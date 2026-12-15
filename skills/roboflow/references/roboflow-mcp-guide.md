# Count vehicles on a live camera with Codex and Roboflow MCP

Build the traffic-counting workflow from the demo. Connect an RTSP camera, count cars and pickups entering and exiting an intersection, correct detection errors, and query the resulting Vision Events. [Source video](https://www.youtube.com/watch?v=MIABUtMXQkg)

## 1. Connect Codex to Roboflow

Open **Plugins** in Codex, search for **Roboflow**, and install the official plugin. Sign in with your Roboflow account, select your workspace, and approve access. Start a new Codex session and ask `@Roboflow List the projects in my workspace`. Confirm that you see the expected projects. [Demo at 1:22](https://www.youtube.com/watch?v=MIABUtMXQkg&t=82s) · [Roboflow’s Codex setup](https://roboflow.com/integration/codex)

## 2. Add the camera and verify the live feed

Ask Codex to open the Cloud Streaming app and add a network video source. Enter your RTSP URL in the source form, name it `Street Cam`, and check that the live preview appears and its timestamp advances. [Demo at 2:12](https://www.youtube.com/watch?v=MIABUtMXQkg&t=132s)

For a Wi-Fi camera on your local network, run the **Roboflow Video Connector** on a computer that can reach the camera. Add the camera’s local RTSP address through the connector. On Tapo cameras, create a **Camera Account** in the Tapo app and use `/stream1` for the high-quality feed. [Roboflow Video Connector](https://docs.roboflow.com/deployment/roboflow-cloud/cloud-streaming/install-a-connector) · [Tapo RTSP setup](https://www.tapo.com/en/faqs/how-to-view-tapo-camera-on-pc-nas-or-nvr-using-rtsponvif)

> Open Roboflow Cloud Streaming and help me add an RTSP source called Street Cam. Show me the live preview once it connects.

### Use a movable stand

- **Tapo C320WS on a floor stand.** Use its included template to secure the three-hole base to a flat mounting plate attached to a sturdy tripod or freestanding stand. Check that the plate has room for all three fasteners. Lock the camera angle before defining the counting boundary. [Tapo C320WS mounting guide](https://static.tp-link.com/upload/manual/2023/202310/20231023/1910013545_Tapo%20C320WS%202.20_UG_V1.pdf#page=14)
- **Tapo C120 on a shelf or table.** Its built-in adjustable base works on a flat surface and can attach magnetically to suitable steel. This is the simpler option if you already have a surface at the right height. [Tapo C120 setup guide](https://www.tp-link.com/au/document/28918/)

## 3. Build and test the baseline counter

Start with the pretrained **RF-DETR Nano** detector used in the demo. Have Codex outline the intersection, track detections across frames, and count crossings of the boundary. Keep separate entry and exit totals. Check the overlay against a few actual crossings and note any duplicate counts, missed vehicles, or false positives. A roadside plant triggered the first detector in the demo. [Demo at 3:14](https://www.youtube.com/watch?v=MIABUtMXQkg&t=194s) · [Roboflow Workflows](https://docs.roboflow.com/workflows)

> Build a Workflow for Street Cam with pretrained RF-DETR Nano. Show me the intersection boundary on the preview. Count a vehicle once per boundary crossing, in either direction, and show separate entry and exit counts. Include cars and pickup trucks. Exclude bicycles and motorcycles.

### Frame the road and crop before detection

1. **Start with the live preview.** Move and aim the camera until the lanes you want to count fill most of the frame. Leave room on both sides of each counting boundary so the tracker can see a car approach, cross, and continue. Check the farthest lane and test after dark if you plan to count at night.
2. **Crop excess scenery before the model.** If the stream still includes a lot of sky, sidewalk, or foreground, add a **Relative Static Crop** block and feed its output to RF-DETR Nano. Nano’s default input is 384×384. Cropping before resizing lets cars occupy more of those pixels. Keep the crop, counting boundary, and detections aligned in the preview. [Roboflow crop example](https://roboflow.com/blog/workflows-expressions) · [RF-DETR input sizes](https://rfdetr.roboflow.com/latest/learn/run/detection/)
3. **Check the counts on the same short clip.** Compare full-frame and cropped runs against your own tally, especially on the far lanes. If 4 MP gives you reliable counts, keep it. Consider 4K if you need to keep a wide view and distant cars still appear small. At the same field of view, 3840×2160 gives 1.5× as many pixels across a vehicle as 2560×1440. [Roboflow on resizing small objects](https://docs.roboflow.com/datasets/versions/dataset-versions/image-preprocessing)
4. **Recheck after moving the stand.** Open a fresh preview, realign the crop and counting boundary, and verify a few crossings in each direction before relying on the counts again.

> Preview a crop around the intersection. Include the approaches and departures on each lane I want to count. Show the crop and counting boundary together, then compare the cropped and full-frame counts on the same clip.

## 4. Capture frames, auto-label, and review

Have Codex sample frames from the live feed and put them into an object-detection dataset. The demo used FFmpeg and captured 12 frames. Run Auto Label, then open the annotation editor in Codex. Add missed vehicle boxes, adjust loose boxes, and delete boxes on plants, awnings, and bus stops. Use the same class policy across the dataset, including pickup trucks. [Demo at 4:53](https://www.youtube.com/watch?v=MIABUtMXQkg&t=293s) · [Roboflow Datasets](https://docs.roboflow.com/datasets)

> Capture 12 frames from Street Cam for a first pass. Include clear cars and pickups and frames with the objects the baseline mistakes for vehicles. Auto-label the cars and pickups, then open the annotation editor so I can review the boxes before training.

## 5. Fine-tune and compare before switching

Create training, validation, and test splits from reviewed data. Keep adjacent frames from the same clip together in one split so nearly identical footage stays out of the holdout. Fine-tune RF-DETR Nano. Compare the new version and the baseline on the same held-out footage, using manual entry and exit counts and examples of the original false positives. Twelve frames were enough to demonstrate the loop. Use fresh clips from different times and lighting conditions to decide whether to switch the live workflow. [Demo at 9:16](https://www.youtube.com/watch?v=MIABUtMXQkg&t=556s)

> Fine-tune RF-DETR Nano on the reviewed dataset. Keep the held-out footage separate. Compare the models on missed vehicles, false detections, and entry and exit counts. If the fine-tuned model improves the result, update the Workflow and reopen the live preview. Check that the bicycle and motorcycle filter preserves cars and pickups.

## 6. Record Vision Events and query the results

Create an intersection-counting use case in **Vision Events**. Send an event for each crossing with its direction, timestamp, and annotated frame or vehicle crop. Add the track ID when available for deduplication within a stream session. Verify that real crossings produce events, then review questionable examples and collect them for the next round of annotation. [Demo at 12:07](https://www.youtube.com/watch?v=MIABUtMXQkg&t=727s) · [Roboflow Vision Events tools](https://docs.roboflow.com/agents/mcp-server#vision-events)

> For Street Cam over the last hour, give me the entry and exit totals. Review the vehicle crops for black cars. Deduplicate repeat views of the same vehicle where possible, report uncertain dark vehicles separately, and link to sample events.

The demo reported 118 entries, 112 exits, and 27 black cars. It kept 14 uncertain dark vehicles separate because lighting or image quality made their color hard to judge. [Demo result at 16:18](https://www.youtube.com/watch?v=MIABUtMXQkg&t=978s)
