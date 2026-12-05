---
title: "Turning USB peripherals into Bad USB device"
date: "2014-10-17"
order: 7
author: "CRC Web Person"
categories: ["Uncategorized"]
---

No effective defenses from USB attacks are known. Malware scanners cannot access the firmware running on USB devices. USB firewalls that block certain device classes do not (yet) exist. And behavioral detection is difficult, since a BadUSB device’s behavior when it changes its persona looks as though a user has simply plugged in a new device.

To make matters worse, cleanup after an incident is hard: Simply reinstalling the operating system – the standard response to otherwise ineradicable malware – does not address Bad USB infections at their root. The USB thumb drive, from which the operating system is reinstalled, may already be infected, as may the hardwired webcam or other USB components inside the computer. A Bad USB device may even have replaced the computer’s BIOS – again by emulating a keyboard and unlocking a hidden file on the USB thumb drive.

**Once infected, computers and their USB peripherals can never be trusted again.**

I checked with Kingston Chat support and our DataTraveler Locker+ G2 Drives are not affected because of their specific passcode and encryption methods.

Here are a few others below…

SPYRUS today announced that all SPYRUS bootable Windows To Go and Encrypting Storage Drives, including the Secured by SPYRUS™ Kingston® DT5000, DT6000, and PNY “Secured by SPYRUS drives are invulnerable to “BadUSB” attacks.
