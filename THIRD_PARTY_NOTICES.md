# Third-party notices

The MIT license in `LICENSE` covers the game code (`index.html`), the puzzle content
(`stages/`, `stages.js`) and the helper scripts (`tools/`). It does **not** cover the files below.

| File | What it is | License |
|---|---|---|
| `three.min.js` | [three.js](https://threejs.org) r128, 3D engine | MIT, Copyright 2010-2021 three.js authors |
| `mqtt.min.js` | [MQTT.js](https://github.com/mqttjs/MQTT.js) v5 browser bundle, used for real-time sync | MIT, Copyright MQTT.js contributors |
| `bgm.mp3` | Background music track supplied by the project owner (re-encoded at lower bitrate) | **Not covered by the MIT license.** Rights belong to its original creator. It is included only so the private family game works. Replace it, or remove it, before making the repository public or redistributing the site. |
| `og-image.png` | Social preview image generated for this project | MIT |

## Network services
The game syncs players through public MQTT brokers (`broker.emqx.io`, `broker.hivemq.com`,
`test.mosquitto.org`). They have no uptime guarantee and are subject to their own terms of use.
Do not put anything sensitive in a group name, group password or chat message.
