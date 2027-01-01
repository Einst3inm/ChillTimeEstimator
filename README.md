# Chills

A chill-time estimator. It estimates how long a drink takes to reach a target temperature in the fridge, the freezer or an ice-water bath, and how long ice cubes take to freeze.

**Open the app:** https://einst3inm.github.io/ChillTimeEstimator/

**Download the app** (one file, works offline): https://github.com/Einst3inm/ChillTimeEstimator/releases/latest/download/chills.html

## What it does

The app is an open fridge. It shows the time for the freezer, the fridge, an ice-water bath and ice cubes, all at once.

- **Turn the ring**, or type, to set the size in ml or oz.
- **Start** any of them to get a countdown and a take-out time. All four can run together.
- **An iPhone timer** when you tap Start, if you want one. A shortcut starts it, so it rings with the app closed.
- **The curve** shows the target, now and the take-out time.
- **Measure your own:** two thermometer readings give the time constant of your own fridge.
- **Private:** no account and no trackers. Nothing leaves the device.

Times are estimates. Drinks left in the freezer can freeze and burst. The page can't reliably ring once a phone sleeps or the app is in the background, so set a phone timer too, or turn on the iPhone timer.

## Python

This site's calibration runs on a function originally coded in [Python](https://github.com/Einst3inm/PeriodTracker/blob/main/PeriodTracker.py).

The function is `denomLinExtOrInterPol`, rewritten in JavaScript in `index.html`. The exact version ported is [PeriodTracker.py at commit 6dad460](https://github.com/Einst3inm/PeriodTracker/blob/6dad460dfbbf02f6c9bed8fa4b2b7fa166c03bc1/PeriodTracker.py). It is applied to ln(T − Tc) against time.

## Where the numbers come from

- SINTEF (2025), [What's the most efficient way to cool a drink?](https://blog.sintef.com/energy/efficient-way-to-cool-a-drink/), with exact times listed by [beverage-chill](https://github.com/jman4162/beverage-chill)
- Butts and Murillo (2023), [Cooling Beer with a Wet Paper Towel](https://doi.org/10.32388/AARDLP.2)
- Schulze Grachtrup and others (2017), [A setup for fast cooling of liquids in sealed containers](https://arxiv.org/abs/1702.07014)
- Clark, Shevlin and Soffen (2010), [Heat Transfer in Glass, Aluminum, and Plastic Beverage Bottles](https://eric.ed.gov/?id=EJ935047)
- Berno, Knabben and Hermes (2022), [Modeling of the time evolution of the solidification front in ice cubes](https://doi.org/10.1016/j.ijrefrig.2022.06.026)
- Libbrecht and Lui (2003), [An Investigation of Laboratory-Grown "Ice Spikes"](https://arxiv.org/abs/cond-mat/0310267)

How it works, in the app, shows how each time constant is worked out.

## The family

Chills is one of a family of 9 apps with simple uses. The others are:

- [Cycles](https://einst3inm.github.io/PeriodTracker/) tracks period cycles.
- [Dutch?](https://einst3inm.github.io/BillSplitter/) splits a bill.
- [k’ching](https://einst3inm.github.io/MoneyPlanner/) plans your money and shows it in charts.
- [Julian Days](https://einst3inm.github.io/JulianDateConverter/) converts dates to Julian Dates and back.
- [QR Codes](https://einst3inm.github.io/QRCodeGenerator/) turns a link into a QR code.
- [Spins](https://einst3inm.github.io/WheelSpinner/) spins a wheel to pick something at random.
- [Gains](https://einst3inm.github.io/GymTracker/) tracks gym workouts.
- [Lines](https://einst3inm.github.io/LinearInterpolator/) estimates values between or beyond points you know.

## Font

Plus Jakarta Sans is embedded in `index.html`. Copyright 2020 The Plus Jakarta Sans Project Authors (https://github.com/tokotype/PlusJakartaSans), under the SIL Open Font License, Version 1.1. The full licence is in a comment at the top of `index.html`.
