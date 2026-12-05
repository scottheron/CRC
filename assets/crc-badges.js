/**
 * Expanding certification-badge popover on team bio pages.
 * Opens on hover (mouse), tap (touch), and keyboard focus.
 * Closes on mouse leave, Escape, click/tap outside, and blur.
 * Tap toggles the popover instead of opening the full image;
 * a click on the popover image still opens the full-size file.
 */
(function () {
  var GAP = 8;
  var MARGIN = 8;
  var tiles = document.querySelectorAll("p.crc-cert");
  if (!tiles.length) return;

  var open = null; // { tile, trigger, popover }
  var lastPointerType = "mouse";
  var closeTimer = null;
  var suppressHoverUntil = 0;

  function notePointer(event) {
    var type = event.pointerType || lastPointerType;
    lastPointerType = type;
    if (type === "touch" || type === "pen") {
      // Browsers fire compatibility mouse enter/leave after a tap; ignore them
      // briefly so the popover is not opened-then-closed in the same gesture.
      suppressHoverUntil = Date.now() + 1200;
    }
  }

  function isRealMouseHover(event) {
    return event.pointerType === "mouse" && Date.now() >= suppressHoverUntil;
  }

  function cancelClose() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function closePopover() {
    cancelClose();
    if (!open) return;
    if (open.trigger) open.trigger.setAttribute("aria-expanded", "false");
    if (open.popover && open.popover.parentNode) open.popover.parentNode.removeChild(open.popover);
    open = null;
  }

  function scheduleClose() {
    cancelClose();
    closeTimer = setTimeout(closePopover, 120);
  }

  function placePopover(anchor, popover) {
    var tr = anchor.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var pr = popover.getBoundingClientRect();
    var pw = pr.width;
    var ph = pr.height;

    var left = tr.left + tr.width / 2 - pw / 2;
    left = Math.max(MARGIN, Math.min(left, vw - MARGIN - pw));

    var below = tr.bottom + GAP;
    var above = tr.top - GAP - ph;
    var top;
    if (below + ph <= vh - MARGIN) {
      top = below;
    } else if (above >= MARGIN) {
      top = above;
    } else {
      var roomBelow = vh - MARGIN - below;
      var roomAbove = tr.top - GAP - MARGIN;
      top = roomBelow >= roomAbove ? below : above;
      top = Math.max(MARGIN, Math.min(top, vh - MARGIN - ph));
    }

    popover.style.left = Math.round(left) + "px";
    popover.style.top = Math.round(top) + "px";
  }

  function openFor(tile) {
    cancelClose();
    if (open && open.tile === tile) {
      placePopover(tile, open.popover);
      return;
    }
    closePopover();

    var img = tile.querySelector("img");
    var link = tile.querySelector("a");
    var trigger = link || tile;
    var href = (link && link.getAttribute("href")) || (img && (img.getAttribute("src") || img.src)) || "";
    var src = (img && (img.currentSrc || img.src)) || href;
    var alt = (img && (img.getAttribute("alt") || "")) || "";

    var pop = document.createElement("div");
    pop.className = "crc-cert-popover";
    pop.setAttribute("data-testid", "cert-popover");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", alt || "Certification badge");
    pop.id = "crc-cert-popover";

    var inner = document.createElement("div");
    inner.className = "crc-cert-popover-inner";

    var popLink = document.createElement("a");
    popLink.className = "crc-cert-popover-link";
    popLink.href = href || src;

    var popImg = document.createElement("img");
    popImg.src = src;
    popImg.alt = alt;
    popLink.appendChild(popImg);
    inner.appendChild(popLink);

    if (alt) {
      var cap = document.createElement("p");
      cap.className = "crc-cert-popover-caption";
      cap.textContent = alt;
      inner.appendChild(cap);
    }

    pop.appendChild(inner);
    document.body.appendChild(pop);

    trigger.setAttribute("aria-expanded", "true");
    trigger.setAttribute("aria-controls", pop.id);

    function reposition() {
      if (open && open.popover === pop) placePopover(tile, pop);
    }
    popImg.addEventListener("load", reposition);
    placePopover(tile, pop);

    pop.addEventListener("pointerenter", function (event) {
      if (isRealMouseHover(event)) cancelClose();
    });
    pop.addEventListener("pointerleave", function (event) {
      if (!isRealMouseHover(event)) return;
      var next = event.relatedTarget;
      if (next && tile.contains(next)) return;
      scheduleClose();
    });

    open = { tile: tile, trigger: trigger, popover: pop };
  }

  function onReposition() {
    if (open) placePopover(open.tile, open.popover);
  }

  window.addEventListener("resize", onReposition);
  window.addEventListener("scroll", onReposition, true);

  document.addEventListener(
    "pointerdown",
    function (event) {
      notePointer(event);
      if (!open) return;
      if (open.tile.contains(event.target)) return;
      if (open.popover && open.popover.contains(event.target)) return;
      closePopover();
    },
    true
  );

  document.addEventListener("keydown", function (event) {
    lastPointerType = "keyboard";
    if (event.key === "Escape" && open) {
      event.preventDefault();
      closePopover();
    }
  });

  Array.prototype.forEach.call(tiles, function (tile) {
    var link = tile.querySelector("a");
    var trigger = link || tile;
    if (!link) {
      tile.setAttribute("tabindex", "0");
      tile.setAttribute("role", "button");
    }
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");

    trigger.addEventListener("pointerdown", function (event) {
      notePointer(event);
    });

    trigger.addEventListener("pointerenter", function (event) {
      if (isRealMouseHover(event)) openFor(tile);
    });

    tile.addEventListener("pointerleave", function (event) {
      if (!isRealMouseHover(event)) return;
      var next = event.relatedTarget;
      if (next && open && open.popover && open.popover.contains(next)) return;
      scheduleClose();
    });

    trigger.addEventListener("focus", function () {
      // A tap also focuses the tile; opening here would let the following
      // click toggle the popover closed immediately.
      if (lastPointerType === "touch" || lastPointerType === "pen") return;
      openFor(tile);
    });

    trigger.addEventListener("blur", function (event) {
      var next = event.relatedTarget;
      if (next && open && open.popover && open.popover.contains(next)) return;
      scheduleClose();
    });

    tile.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest(".crc-cert-popover")) return;
      event.preventDefault();
      event.stopPropagation();
      var type = lastPointerType;
      var isOpen = open && open.tile === tile;
      if (type === "touch" || type === "pen") {
        if (isOpen) closePopover();
        else openFor(tile);
      } else if (!isOpen) {
        openFor(tile);
      }
    });
  });
})();
