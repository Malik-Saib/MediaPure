import type { Guide } from "./guides";

export const newGuides: Guide[] = [
  {
    slug: "remove-metadata-from-whatsapp-photos",
    title: "How to Remove Metadata from WhatsApp Photos",
    seoTitle: "Remove Metadata from WhatsApp Photos | MediaPure",
    description: "What WhatsApp removes from a normal photo send, what survives in document and original-quality sends, and how to clean a photo before it leaves your phone.",
    intro: "WhatsApp handles a photo very differently depending on how you send it. A picture sent the normal way is compressed and loses most of its metadata on the way. The same picture sent as a document, or in an original-quality mode, can travel with its location, camera details and timestamps intact. This guide explains which route does what, and how to clean a photo yourself when the contents matter.",
    sections: [
      {
        heading: "What a normal WhatsApp photo send does to metadata",
        paragraphs: [
          "When you pick a photo from the gallery and send it as a picture, WhatsApp re-encodes it before delivery. The received image is smaller, usually resized, and most of the original EXIF block does not survive the trip: GPS coordinates, camera model, lens details and the original capture timestamp are generally dropped or replaced. The recipient sees the picture, not the record that came with it.",
          "That behaviour is a side effect of compression, not a privacy feature, and it is not guaranteed field by field. WhatsApp updates its apps regularly, and handling can differ between the Android, iPhone, web and desktop versions. Treat a normal send as probably cleaned rather than certainly cleaned, and never rely on it for a photo where location disclosure would be a real problem.",
          "One more subtlety is that the received file is a new file, not your file with pieces removed. WhatsApp creates it during sending, which is why its size, dimensions and internal timestamps describe the send rather than the moment of capture. If you later compare the received copy with your gallery original, expect them to differ in almost every technical respect, even though the picture looks much the same at chat size. It is also why a recipient cannot recover stripped fields from the copy they received.",
          "The same caution applies to photos you send to yourself. Many people use a chat with themselves, or a group they control, as a quick way to move full-quality photos between a phone and a computer. A document send into that chat preserves the metadata just as faithfully as one sent to a stranger. If those files are later forwarded, backed up or uploaded from the computer, the record is still inside them, long after you have forgotten which route they travelled.",
          "End-to-end encryption, which WhatsApp applies to chats and optionally to backups, protects messages from outsiders in transit and at rest. It does not change what the file contains for the people inside the conversation. Every participant who receives an original file receives its metadata in readable form, encryption or not. Privacy from the recipient is a separate question from privacy from the network, and metadata belongs to the first question, not the second.",
          "Group chats deserve a mention of their own. A photo posted as a document in a family or work group is available to every member, including people you may not know well, and any member can download and forward the original. The sender often chose the document route only to keep the quality up for printing or viewing. If you run a group where originals are shared, it is worth saying once that document sends keep everything, so people can choose deliberately.",
          "The extra step takes under a minute once it is familiar, and the scan report is the part not to skip, because it sometimes surprises people. A screenshot of a photo may carry less than expected, while a photo exported from an editing app may carry more, including the app name and edit details. Knowing which case you are in turns cleaning from a superstition into a check with a definite answer, and the cleaned copy can then be filed alongside the original with confidence.",
          "Nor can cleaning change what other people already hold. Photos you sent in the past, in whatever form, stay as they are in other people's chats, galleries and backups. That is not a reason to treat the exercise as pointless: most accidental disclosure is routine and future-facing — the next listing, the next group photo, the next document send. Cleaning from today onward closes the route that your future photos would otherwise keep taking."
        ]
      },
      {
        heading: "Sending as a document or in original quality keeps the file intact",
        paragraphs: [
          "WhatsApp also offers ways to send a photo at full quality: attaching it as a document, or choosing an HD or original-quality option where the app offers one. These routes exist so the file arrives unchanged, and unchanged includes the metadata. A photo sent this way can carry its GPS coordinates, device details and capture time to the recipient exactly as they were recorded.",
          "This is the route people choose without thinking about metadata at all, because the reason for picking it is quality: sending a design, a scan or a print-ready image. If you use an original-quality route for quality reasons, assume the embedded record travels too, and clean the file first whenever the photo was taken somewhere private, such as your home."
        ]
      },
      {
        heading: "WhatsApp Web, desktop and chat backups",
        paragraphs: [
          "Sending from WhatsApp Web or the desktop apps follows the same broad split: a picture sent as a photo is processed, while a file attached as a document is delivered as it stands. The details can vary by version, so the safe habit is the same on a computer as on a phone: decide whether you are sending a picture or a file, because the metadata outcome follows that choice.",
          "Backups are a separate concern. A WhatsApp chat backup preserves the media as it was sent or received, so a photo that arrived with metadata keeps it in the backup copy. Forwarding from a backup or from the chat re-sends whatever state the file is in at that point. Cleaning a photo before the first send is the only point where you control every later copy."
        ]
      },
      {
        heading: "Photos you receive and forward",
        paragraphs: [
          "A photo that reaches you through a normal WhatsApp send has usually already lost most of its original metadata, but a photo that reaches you as a document may not have. When you forward either kind, what leaves your phone is the file as you hold it. If a received photo shows someone's home, children or workplace and it arrived as an original file, treat it as metadata-bearing until you have checked it.",
          "Saving a received photo to your gallery does not clean it, and re-sending it as a picture may strip fields unpredictably rather than completely. Where a photo is sensitive, save the actual file, scan it as you would one of your own, and forward a cleaned copy. That protects the person in the photo as well as yourself."
        ]
      },
      {
        heading: "How to clean a photo before sending it on WhatsApp",
        paragraphs: [
          "The reliable workflow is to clean the file before WhatsApp touches it. Keep your original in the gallery, open a metadata cleaner such as MediaPure in your phone's browser, and select a copy of the photo. Review the scan report first: it lists the fields found, grouped into categories such as location, device and timestamps, so you can see exactly what would have travelled with the file.",
          "Download the cleaned copy and send that file in WhatsApp instead of the gallery original. Because the metadata is already gone, you can then use whichever send route suits the picture, including a document or original-quality send when you need the full resolution for printing or work. MediaPure is free to use, and files uploaded for processing are not kept; cleaned downloads are held only temporarily and then expire."
        ]
      },
      {
        heading: "What cleaning cannot do",
        paragraphs: [
          "Metadata removal deals with the invisible record, not the visible picture. A photo taken through a window may show a street sign, a house number or a recognisable landmark, and no cleaner can remove what is in the pixels. Check the image itself before sending, especially reflections, documents on a desk and screens in the background.",
          "Cleaning also cannot recall a photo that has already been sent. If you have previously shared an original file with location attached, the copies already delivered keep it. The habit is worth building for future sends rather than worrying about past ones: clean first, then send, and let the send route be a quality decision instead of a privacy gamble."
        ]
      }
    ],
    faqs: [
      { q: "Does WhatsApp remove location from photos automatically?", a: "A photo sent the normal way is recompressed, and its GPS and most other EXIF fields generally do not survive. It is a side effect of compression rather than a guaranteed privacy feature, and it does not apply to document or original-quality sends." },
      { q: "Does sending a photo as a document on WhatsApp keep its metadata?", a: "Yes, that is the point of the route: the file is delivered unchanged, so its embedded location, device and timestamp fields travel with it. Clean the file first if any of those should not be shared." },
      { q: "Can the person I send a photo to see where it was taken?", a: "With a normal photo send, usually not from the file itself. With a document or original-quality send of an uncleaned photo, yes: the coordinates can be read with a metadata viewer. Visible landmarks in the picture are a separate risk either way." },
      { q: "Does WhatsApp Web strip metadata the same way as the phone app?", a: "Broadly, yes: pictures sent as photos are processed, while documents are delivered as files. Handling can vary by version, so for a sensitive photo, clean it before sending rather than relying on the app." },
      { q: "How do I clean a photo before sending it on WhatsApp?", a: "Open a metadata cleaner such as MediaPure in your browser, scan a copy of the photo, review the report, and download the cleaned version. Send that copy in WhatsApp, by any route, and keep your original in the gallery." }
    ]
  },
  {
    slug: "remove-location-before-posting-social-media",
    title: "How to Remove Location from Photos Before Posting on Social Media",
    seoTitle: "Remove Location Before Posting on Social Media | MediaPure",
    description: "What social platforms strip from public uploads, where your location survives instead, and a simple pre-posting routine that removes GPS before a photo goes anywhere.",
    intro: "Most social platforms process the photos you upload publicly, and much of the embedded metadata does not reach the public version. That leads many people to assume location is never a problem on social media. The assumption breaks down around the edges: direct messages, cloud links, emailed originals and some upload routes can carry the original file, GPS included. This guide explains what platforms do, where location survives, and the short routine that removes the question entirely.",
    sections: [
      {
        heading: "What platforms strip from a public upload",
        paragraphs: [
          "When you post a photo to a feed on a major platform such as Instagram, Facebook, TikTok or X, the service re-encodes the image for display and generally removes the EXIF block, including GPS coordinates, from the version other people can see or download. That is why downloading a photo from a public post usually shows little or no camera information.",
          "Two cautions apply. First, this behaviour is a product decision, not a promise: it differs between platforms, between the app and the website, and it can change without notice. Second, it only describes the public copy. The platform receives your original file at upload, and what a service does with uploads on its own systems is outside your control. Cleaning before upload is the only step that covers both the public copy and the upload itself.",
          "It is also worth knowing that a downloaded public photo is not the only thing other people can obtain. Platforms have at various times offered extra routes — an original-quality view, a partner or business copy, a download for advertisers or collaborators — and these have not always matched the public version's processing. The details shift too often to list reliably, which is precisely the argument for removing location before upload: a file with no coordinates has nothing to leak through any of these side doors.",
          "Travel photos deserve special care under this heading. A holiday album shared by link while you are still away combines location with absence: the files can say where your home is, and the captions say you are not in it. Many people already delay posting holiday pictures until they return, for exactly this reason. The same logic applies to the files behind the pictures, which is why a shared folder of originals deserves the same delay, or a clean, as the public post itself.",
          "Children's locations raise the stakes further. A geotagged photo taken outside a school, a sports club or a relative's house records a place a child attends regularly, with times attached. Such photos are usually shared with good intentions to a small circle, but circles widen through forwards and re-shares, and the file does not know it was meant to stay private. Cleaning photos of children before they are shared anywhere is one of the highest-value uses of the habit this guide describes.",
          "If you post in batches — a week of content, a set of listing photos — clean the batch in one sitting before any of it goes out. Doing it photo by photo at posting time invites the one rushed exception that undoes the routine. Keep the cleaned set in its own folder, post only from that folder, and let the originals stay in the library untouched. A folder-level habit is far easier to keep than a file-level decision repeated under deadline pressure.",
          "One more setting is worth knowing about: your phone may attach a location to photos taken inside other apps, such as a social app's own camera. Those in-app cameras have their own permissions and behaviour, and their output may not pass through your normal library workflow at all. If you shoot inside an app for a sensitive post, check what the exported or downloaded result contains, or take the photo with your regular camera and clean it before importing it into the app.",
          "Timing interacts with cleaning in one more way. A cleaned photo posted immediately still announces, in the visible sense, that you are at the place shown, even though its file is silent. For most posts that is harmless and intended. For a small set — an empty house during a trip, a child at a regular activity, a valuable item kept at home — the combination of a clean file, a careful look at the frame and a later posting time is the complete version of the precaution."
        ]
      },
      {
        heading: "Where your location survives instead",
        paragraphs: [
          "Location leaks around social media more often than through it. Photos sent in direct messages may be delivered as files rather than processed images, depending on the platform and the quality setting used. A link to a cloud storage folder shares the original file exactly as it sits in the folder. An emailed attachment does the same. In each case the recipient can read the coordinates with a free metadata viewer.",
          "Screenshots and re-shares complicate the picture further. Someone who receives your original file can post it elsewhere, where another platform's processing is the only thing between your GPS data and a new audience. Once an original file is circulating, you cannot control where it goes. The time to remove location is before the first share, not after a photo starts moving."
        ]
      },
      {
        heading: "Why a home location is the sensitive one",
        paragraphs: [
          "Most photos are taken where life happens, which usually means at home. A single geotagged photo of a renovation, a new pet or an item for sale can place your house on a map precisely. A pattern of photos can do more: timestamps and repeated locations sketch routines, such as when a house is empty during a holiday, which a countdown of holiday posts can confirm in the visible captions.",
          "None of this requires a determined attacker. Metadata viewers are free and common, and marketplace and community posts are routinely downloaded by strangers. The risk is not that everyone checks; it is that anyone can, at no cost, and you cannot tell who did. Removing location from photos taken at home is a small habit that closes the easiest version of this problem."
        ]
      },
      {
        heading: "A pre-posting cleaning workflow",
        paragraphs: [
          "Build the routine into posting rather than treating it as a separate chore. Start from the photo you intend to publish and make the cleaned version the one you post. Open a metadata cleaner such as MediaPure in your browser, select the photo, and read the scan report: it shows the fields found before anything is removed, including whether GPS coordinates are present at all.",
          "Download the cleaned copy, check that it looks identical, and post that file. Keep the original in your private library or archive, where its location and timestamps remain useful to you for searching and memories. MediaPure's image metadata cleaner is free, shows a before-and-after report for each file, and does not keep uploaded files; the cleaned download is available temporarily and then expires."
        ]
      },
      {
        heading: "Platform settings help, but they are not cleaning",
        paragraphs: [
          "Phones and platforms offer partial controls. You can turn off location tagging in your camera so new photos are never geotagged, use a share-sheet option that omits location for a single send, or check a platform's settings for location-related options. Each of these is worth using, and each is scoped: the camera setting affects future photos only, the share option affects that send only, and platform settings govern the platform's copy rather than the file.",
          "Treat these controls as prevention and the cleaning workflow as removal. Prevention stops new location data being written; removal deals with the photos you already have, including ones taken before you changed a setting, received from other people, or exported from another app. A photo's current file, not its history, is what the next recipient can read."
        ]
      },
      {
        heading: "Check the picture, not just the file",
        paragraphs: [
          "A cleaned file can still announce where you live. House numbers, street signs, a recognisable school uniform, post with your name on it and reflections in windows or mirrors all live in the pixels, beyond the reach of any metadata tool. Before posting, look at the photo the way a stranger would and ask what it shows, not just what it carries.",
          "It also helps to think about timing. Posting a photo the moment it is taken tells viewers where you are now; posting it later tells them where you were. Neither is automatically wrong, but for travel and children's activities the delay is often the simplest privacy measure available, and it costs nothing. Clean the file, check the picture, and choose the moment: three small decisions that together cover most of the risk."
        ]
      }
    ],
    faqs: [
      { q: "Do Instagram and Facebook remove GPS from uploaded photos?", a: "The public versions are generally re-encoded with the EXIF block, including GPS, removed. That behaviour is not guaranteed, can differ between surfaces, and does not cover direct messages, cloud links or emailed originals." },
      { q: "Can someone find my home address from a photo I posted?", a: "If the file they receive still contains GPS coordinates, yes: the location can be read precisely with a metadata viewer. That is most likely with original files shared by message, link or email, rather than a processed public post." },
      { q: "Is turning off camera location enough?", a: "It prevents new photos from being geotagged, which is a good background safeguard. It does nothing for photos already taken or received, so clean existing photos before sharing them." },
      { q: "Should I clean photos even if the platform strips metadata?", a: "It is the safer habit. The platform receives your original at upload, processing behaviour can change, and the same photo may later travel by routes that keep the file intact. A cleaned copy is safe on every route." },
      { q: "Does removing location change how my photo looks?", a: "No. Location is stored in the file's metadata, not in the picture. A proper cleaner removes the metadata without re-encoding the image, so the photo looks the same; always keep your original in a private archive." }
    ]
  },
  {
    slug: "remove-metadata-from-iphone-videos",
    title: "How to Remove Metadata from iPhone Videos",
    seoTitle: "Remove Metadata from iPhone Videos | MediaPure",
    description: "What location and device data an iPhone video can carry, what the Photos share options do and do not remove, and how to make a permanently cleaned copy.",
    intro: "An iPhone video is an MOV file, and like a photo it can carry a record of how it was made: the device model, the recording time and, when Location Services allows it, where it was filmed. Apple's sharing options can keep location out of a single send, but they do not rewrite the file in your library. This guide explains what an iPhone video contains, what the built-in options actually do, and how to produce a cleaned copy when a video needs to travel as a file.",
    sections: [
      {
        heading: "What metadata an iPhone video can contain",
        paragraphs: [
          "A video recorded on an iPhone typically records the device model, the software that wrote the file, creation and modification times, and technical details such as dimensions, frame rate and orientation. If the Camera app has location access, the container can also hold the coordinates where recording started, stored as a location value in the file's metadata rather than anything visible in the footage.",
          "Some clips carry more than a single position. Depending on the device, mode and apps involved, a video file can include additional timed data recorded alongside the picture. The exact contents vary between iPhone models, iOS versions and recording modes such as Cinematic or slow motion, so the practical step is to scan the actual file rather than guess from the device that made it.",
          "It helps to separate the video's technical description from its personal record. Resolution, frame rate, codec and duration describe the footage and are needed by players; they say nothing about you. The personal layer is thinner but sharper: the device that filmed it, the moment it started, and the place. A scan report groups findings so you can see which layer each field belongs to, and cleaning is concerned with the second layer while leaving the first intact.",
          "There is a related habit to avoid: re-exporting a video through an editing app purely to change its metadata. An export usually re-encodes the footage, which can soften it, change its file size and take far longer than a container-level clean — and the exported file may carry the editor's own name and timestamps in place of the phone's. Editing is for changing the video; cleaning is for changing the record. Using the first to do the second's job costs quality, and may not even remove the fields you cared about.",
          "Size limits push people toward file routes more than they expect. A long high-resolution clip may be too large for an email attachment, so it goes by cloud link or a transfer service instead — still the original file, still complete. The delivery method changes with file size, but the metadata outcome does not: wherever the file itself is the thing delivered, its contents are delivered too. Planning a clean before a large delivery avoids discovering this after the link has already been opened.",
          "While you are in Location Services, glance at the list of other apps with access. A video shot inside a social or editing app follows that app's permission, not the Camera app's, and may be tagged even when the system camera is set to Never. This guide is about the Camera app's own recordings, but the file in front of you is the final authority: if a clip was made in another app, scan it rather than reasoning from settings that may not have governed it.",
          "One practical detail: work from the video itself, not from a copy produced by another share action along the way, because intermediate exports can add their own fields or re-encode the footage before cleaning even starts. Selecting the library item directly in the cleaner's file picker keeps the chain short — original, scan, clean, send — and each step is then easy to verify. If Photos offers a choice of versions or edits, choose the one you actually intend to publish.",
          "If you share videos often — to clients, marketplaces or family — make the check a fixed part of the send rather than a judgement call each time. The cost is a minute; the benefit is that the outcome stops depending on your memory of which route strips what. Routes and app behaviours will keep changing over the life of the phone. A verified cleaned copy is the only version of the video whose privacy does not depend on any of them."
        ]
      },
      {
        heading: "The Photos share-sheet option and its limits",
        paragraphs: [
          "When you share a video from Apple Photos, tapping Options at the top of the share sheet may offer a Location toggle, similar to the one for photos. Turning it off asks Photos to leave location out of that shared copy. The wording and availability can vary by iOS version and by destination, so check the sheet each time instead of assuming a previous setting carried over.",
          "The limits matter. The option concerns location for that send; it does not promise to remove device, timestamp or other container fields, and it does not change the original video in your library. If the same video is later exported, attached to an email or copied to a computer, the library original still carries everything it recorded. A share option is a per-send control, not a cleaning of the file."
        ]
      },
      {
        heading: "AirDrop, email and files: when the original travels",
        paragraphs: [
          "Some routes move the video much as it exists. AirDrop between Apple devices generally transfers the file itself, and an email can carry it as a full attachment, subject to size limits. Saving a video to Files, copying it to a computer or uploading it to cloud storage likewise preserves the container and its contents. On these routes, assume the metadata arrives intact unless you cleaned the file first.",
          "Social and messaging apps sit at the other end: they usually re-encode uploaded video and serve their own version, which may drop much of the container data. That behaviour differs by platform, can change, and never applies to the file-to-file routes above. If a video is a client delivery, a listing clip or evidence you are passing on, the file is the deliverable, and it should be cleaned as a file."
        ]
      },
      {
        heading: "Stop new videos recording location",
        paragraphs: [
          "To prevent future recordings from being tagged, open Settings, go to Privacy & Security, then Location Services, then Camera, and set access to Never. New videos and photos will then be recorded without coordinates. The trade-off is that location-based organisation and memories stop working for new material, and the change does nothing to videos already in your library.",
          "A middle course is to leave the setting on for everyday filming and switch it off before recording somewhere sensitive. Either way, review the permission after major iOS updates and remember that third-party camera apps have their own location permissions. Prevention decides what gets written; it never edits what is already stored."
        ]
      },
      {
        heading: "Make a permanently cleaned copy",
        paragraphs: [
          "When a video needs to leave your phone as a file without its record attached, work on a copy. Open a video metadata cleaner such as MediaPure in Safari, select the video from Photos or Files, and read the scan report first: it lists what the container holds, including location, device and timestamp fields, before anything is changed. Then download the cleaned version and keep it separate from the library original.",
          "A proper video cleaner rewrites the container without re-encoding the picture and sound, so the footage looks and plays the same and the process is fast. Check the result before sending: it should play correctly, keep its audio, run for the same duration and show the right way up. MediaPure is free to use, shows a before-and-after report, and does not keep uploaded files; cleaned downloads are held temporarily and then expire."
        ]
      },
      {
        heading: "Check the cleaned video before it goes",
        paragraphs: [
          "Verification is quick and worth the minute it takes. Play the cleaned copy from the place you saved it, not from a cached preview, and confirm the picture, sound and orientation are unchanged. If the cleaner provides a report for the output, compare it with the original scan: location and device fields should be gone, while the technical properties the video needs to play remain.",
          "Finally, be careful about which twin you send. Libraries make it easy to attach the original by mistake when a cleaned copy sits beside it, especially when both show the same thumbnail. Name or file the cleaned version distinctly, send from that location, and keep the original private in your library, where its full record remains useful to you."
        ]
      }
    ],
    faqs: [
      { q: "Does an iPhone video record my location?", a: "It can. If the Camera app has location access, the MOV container may include the coordinates where recording started, along with the device model and recording time. A scan of the actual file is the way to know." },
      { q: "Does the Photos share option remove all video metadata?", a: "No. The Location toggle, where offered, covers location for that particular send. It does not rewrite the library original or promise to remove device, timestamp and other container fields." },
      { q: "Will cleaning a video reduce its quality?", a: "A cleaner that rewrites the container without re-encoding copies the picture and sound unchanged, so quality is preserved. Re-encoding tools are the ones that can soften footage; check which method a tool uses." },
      { q: "Does AirDrop remove metadata from videos?", a: "Do not rely on it. AirDrop generally transfers the file much as it exists, so clean a copy first if the video should travel without its location or device record." },
      { q: "How do I stop future iPhone videos saving location?", a: "In Settings, under Privacy & Security and Location Services, set Camera location access to Never. This affects new recordings only; existing videos keep their stored location until cleaned." }
    ]
  },
  {
    slug: "remove-metadata-from-android-videos",
    title: "How to Remove Metadata from Android Videos",
    seoTitle: "Remove Metadata from Android Videos | MediaPure",
    description: "What an Android MP4 video can record about you, what Google Photos sharing options do and do not change, and how to create a cleaned copy for sharing as a file.",
    intro: "A video recorded on an Android phone is usually an MP4 file, and the container can hold more than footage: the phone model, recording times and, when the camera has location permission, the coordinates where you filmed. Google Photos offers sharing controls that can help for a single send, but menu names and behaviour vary across Android versions and manufacturers. This guide explains what an Android video contains, what the sharing options really do, and how to make a cleaned copy that is safe to send as a file.",
    sections: [
      {
        heading: "What metadata an Android video can contain",
        paragraphs: [
          "An MP4 from an Android phone typically includes the device make and model, the software or encoder that wrote the file, creation and modification times, and technical properties such as resolution, frame rate and rotation. If the camera app had location access, the container may also carry GPS coordinates for the recording, stored in the file's metadata where a recipient can read them with a suitable viewer.",
          "The details vary more on Android than on a single-maker platform. Different manufacturers' camera apps write different fields, third-party camera and editing apps add their own, and some devices record additional timed data alongside the video. Because of that variety, assumptions based on another phone are unreliable: scan the file you actually intend to share.",
          "Rotation is a useful example of a field that looks personal but is not. Portrait videos are usually stored sideways, with a flag telling players to rotate them, and that flag must survive cleaning or the video plays on its side. A scan may list it among the technical fields; a good cleaner treats it as part of the video rather than part of your record. Reading a report means knowing which entries describe the footage and which describe you.",
          "Shared albums sit between the two cases. A video added to a shared album may be presented to viewers in a processed form, while a member who downloads it may receive something closer to the original, and the behaviour has changed across versions of the service. Because the same album can produce different files for different people, it is a poor place to rely on processing for privacy. Clean before adding, and every member's copy, however it was obtained, starts from the same safe file.",
          "Messaging apps illustrate the split well. A video sent as a normal message is usually compressed for delivery, and much of its container data may not survive; the same video sent to preserve quality, or attached as a file, can arrive complete. People choose the quality route precisely for the videos they care most about — a child's performance, a work recording, a clip meant for editing — which are often the ones whose location matters most. Choosing the route should be done knowing it is also a metadata choice.",
          "Note that some phones bury the camera's location control inside a settings page within the camera app, behind a gear icon visible only in certain modes, and a few models expose it only as a system permission. If you cannot find a toggle by name, the permission route in Android Settings achieves the same result for future recordings. Whichever route you use, record a short test video afterwards and check its details, to confirm the setting actually took effect on your model.",
          "File size is no obstacle to this workflow, but it is worth planning where the cleaned copy lands. Videos are large, download folders fill up, and a cleaned file with an unclear name invites the classic mistake of sending the original instead. Give the cleaned version a distinct name or folder at download time, and send from there. Your future self, in a hurry, should be able to tell the two apart at a glance: the routine only works if the right twin is the easy one to pick.",
          "Finally, remember that other copies may already exist. A video backed up to cloud storage, copied to a computer or saved on a memory card keeps its original metadata in each of those places; cleaning the copy on your phone changes none of them. That is fine — archive copies are meant to stay complete and private. The discipline is simply to know which copies are for sharing, to clean those, and to keep the archives out of shared and synced folders where a file can leave by accident."
        ]
      },
      {
        heading: "Google Photos sharing options and their limits",
        paragraphs: [
          "Google Photos provides ways to share a video by link or to other apps, and its location-related controls can, in some cases, keep recorded location out of what a viewer of a shared link sees. What is available depends on how the video was backed up, whether the location was recorded by the camera or estimated, and the current version of the app. Check the sharing settings for the specific item rather than assuming a general rule.",
          "Even where a sharing control hides location, understand its scope: it governs the shared view, not the file. Downloading the video, sending it as an attachment or moving it to a computer takes the container as it is, location included if it was recorded. A sharing setting is not a cleaning tool, and it offers nothing for device, timestamp and software fields in any case."
        ]
      },
      {
        heading: "When the video travels as a file",
        paragraphs: [
          "Plenty of everyday routes move the original file unchanged: email attachments, cloud drive shares, USB copies to a computer, and messaging sends made as a document or in an original-quality mode. On these routes the recipient receives the container and everything in it. If the video shows your home, your children or a client's premises, its embedded location deserves the same care as a photo's.",
          "Uploads to social and video platforms are different: the service generally re-encodes what it receives and publishes its own version, which may drop much of the container metadata. That is a description of typical behaviour, not a guarantee, and it says nothing about the copy the platform received. Cleaning the file before any upload or send removes the need to keep track of which route does what."
        ]
      },
      {
        heading: "Stop new videos from recording location",
        paragraphs: [
          "Prevention starts in the camera app: look in its settings for a control named Location tags, Save location, Geo tags or similar, and turn it off. You can also review the camera's location permission under Android Settings, in Apps and Permissions, though the exact path differs by manufacturer and Android version. Either step affects future recordings only.",
          "Turning location off has the usual trade-offs: map-based organisation of your library may stop working for new videos, and some camera features use location quietly. Many people leave it on for travel and turn it off at home, where a precise location is most sensitive. Whatever you choose, existing videos are unchanged, so treat prevention and cleaning as separate jobs."
        ]
      },
      {
        heading: "Make a cleaned copy you can send anywhere",
        paragraphs: [
          "For a video that will travel as a file, clean a copy and send the copy. Open a video metadata cleaner such as MediaPure in your phone's browser, choose the MP4, and read the scan report before cleaning: it shows the fields present, including any location, device and timestamp data, so the decision is based on this file rather than on guesswork. Download the cleaned version to a folder where you can tell it apart from the original.",
          "The method matters for quality. A cleaner that rewrites the container without re-encoding keeps the compressed picture and sound exactly as recorded, so the cleaned video looks the same and the job takes seconds rather than minutes. MediaPure's video metadata cleaner is free, presents a before-and-after report, and does not keep uploaded files; the cleaned download is held only temporarily before it expires."
        ]
      },
      {
        heading: "Verify the result on your phone",
        paragraphs: [
          "Before sending, play the cleaned copy from its saved location and check the essentials: picture and sound present, duration unchanged, and the video playing the right way up, since rotation is stored as a flag a good cleaner preserves. If the tool provides an output report, confirm the location and device entries are gone rather than merely hidden in a different viewer.",
          "Keep the original in your private library or archive. Its record — where and when you filmed, and on what — is genuinely useful to you, and cleaning is a one-way operation on the copy. The routine to build is simple: archive the original, clean the copy, send the copy. Applied to videos as well as photos, it means no file you share depends on an app's sharing settings for its privacy."
        ]
      }
    ],
    faqs: [
      { q: "Does an Android video save my location?", a: "It can. If the camera app had location access, the MP4 container may include GPS coordinates along with the phone model and recording times. The fields written vary by manufacturer and app, so scan the file to be sure." },
      { q: "Does sharing through Google Photos remove video metadata?", a: "Sharing controls may keep location out of a shared view in some cases, but they do not rewrite the file. A downloaded, attached or copied video keeps its container data, and device and timestamp fields are outside those controls entirely." },
      { q: "How do I stop my Android camera adding location to videos?", a: "Turn off Location tags or Save location in the camera app's settings, or remove the camera's location permission in Android Settings. Names and paths vary by phone, and the change affects new recordings only." },
      { q: "Will cleaning an MP4 change how it looks?", a: "Not if the cleaner rewrites the container without re-encoding: the picture and sound are copied unchanged. Check that the output plays correctly, keeps its audio and duration, and stays the right way up." },
      { q: "Why does my video's metadata differ from a friend's Android phone?", a: "Manufacturers' camera apps write different fields, and third-party camera or editing apps add their own. Two Android videos can carry quite different records, which is why scanning the actual file beats assuming." }
    ]
  }
];
