Images to add
=============

The site currently shows styled placeholder frames wherever a photo
belongs (no broken image icons). To swap a placeholder for a real
photo:

1. Save your photo into this "images" folder using the exact file
   name listed below.
2. Open the matching HTML file and find the <div class="photo-frame">
   block (the caption inside it names the file).
3. Replace that whole <div class="photo-frame ...">...</div> block with:
   <img src="images/FILENAME.jpg" alt="DESCRIPTION" class="photo-frame-img">
   (add ".photo-frame-img { width:100%; height:100%; object-fit:cover; }"
   to style.css if you want it to fill the same frame shape.)

Suggested files, roughly landscape orientation, ~1200px wide:

  clock-tower.jpg      Kurunegala Clock Tower — used on the home page hero and the About page
  kurunegala-lake.jpg  Kurunegala Lake — home page + About page
  ethagala.jpg         Ethagala / Elephant Rock — home page + About page
  ridi-vihara.jpg      Ridi Vihara (Silver Temple) — home page + About page
  cathedral.jpg        Cathedral of Christ the King — About page
  central-market.jpg   Central Market / bus stand area — About page

Feel free to add more (e.g. the Sunday market, Ethagala Buddha statue
close-up, the Governor's Office ruins) — just copy an existing
photo-frame block in the HTML and point it at a new file name.
