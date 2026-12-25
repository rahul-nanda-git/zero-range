# Zero Range

A live, in-person multiplayer AR shooter for phones. Two or more players join one match, point their phones at each other and fight. The camera recognises the real people in front of it and shows each player's name, health, reloading, firing and spawn-shield status above their head.

Play it: https://rahul-nanda-git.github.io/zero-range/

## How a match works

1. One player taps **Create match**. The lobby shows a four-letter code and a QR code.
2. Everyone else scans the QR code or types the code and taps **Join match**.
3. Each player picks the colour of the top they're wearing, or taps **Scan my top**. Opponents' phones use that colour to tell players apart, so everyone should wear a different colour.
4. The host picks the mode (free for all or teams), the kill limit and the time, then taps **Start match**.
5. Aim at a player and hold **Fire**. Hits, headshots and eliminations sync to every phone. Eliminated players respawn after five seconds with a short spawn shield.

Connect every phone to the same Wi-Fi or to one phone's hotspot. Mobile data on two different networks can block the direct connection.

**Practice vs drills** is a solo mode with three holographic targets that move, shoot back and reload.

## Weapons

| Weapon | Type | Magazine | Notes |
|---|---|---|---|
| Varro M7 | Carbine | 30 | Full auto, red-dot sight |
| Kite-9 | Sidearm | 12 | Semi-auto, tritium night sights |
| Brakk-12 | Breacher | 6 | Pump action, 8 pellets |

Every weapon has a full first-person reload: the magazine drops, the support hand brings a fresh one, and the gun racks or pumps if it was empty. Casings eject, the muzzle flashes and the gunshots are layered and synthesised live.

## Controls

On a phone: move the phone to aim (gyro), or drag the screen if the phone has no gyro. The buttons are Fire, Aim, Reload, Switch and Menu.

On a computer: Space fires, F aims, R reloads, Q switches weapon.

## Safety

Play in a clear, open space. Never run while looking at the screen, and only aim at people who have agreed to play.

## Technology

- three.js for the first-person weapons, hands and effects
- Google MediaPipe Pose Landmarker to find people in the camera view
- PeerJS (WebRTC) for the phone-to-phone match connection
- Web Audio for synthesised weapon sounds

## Ownership

Zero Range is created and owned by **Rahul Nanda**. Powered by **Nearbuystore.in**. See [LICENSE](LICENSE). © 2026 Rahul Nanda. All rights reserved.
