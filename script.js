const filmImages = [
  "00.png",
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.png",
  "6.png",
  "7.png",
  "8.png",
  "9.png",
  "10.png",
  "11.png",
  "12.png",
  "13.png",
  "14.png",
  "15.png",
  "16.png",
  "17.png",
  "18.png",
  "19.png",
  "20.png"
].map((name, index) => ({
  src: `公益短片（半成品）/${name}`,
  title: `短片分镜 ${String(index + 1).padStart(2, "0")}`
}));

const characterImages = [
  { src: "公益短片（半成品）/小雨.png", title: "小雨" },
  { src: "公益短片（半成品）/妈妈.png", title: "妈妈" },
  { src: "公益短片（半成品）/奶奶.png", title: "奶奶" }
];

const gameImages = [
  "Gemini_Generated_Image_3fh6lz3fh6lz3fh6.png",
  "Gemini_Generated_Image_cjukk3cjukk3cjuk.png",
  "qwx7y3z6g5sg_A_highly_detailed_3D_Pixar-style_illustration_of_a_f1ec978d-51a6-4db2-9238-921bde9adeac1.png",
  "qwx7y3z6g5sg_a_wide_shot_of_the_earth_from_space_with_a_green_a_0efdb7b9-4115-4278-b4c8-6bafbc76ebe0.png",
  "qwx7y3z6g5sg_Epic_game_CG_spectacular_battle_between_immortals__d088d913-ba48-4d28-b2bb-9eca073518bf.png",
  "qwx7y3z6g5sg_Long_shot_creature_centered_epic_game_CG_cinematic_704c1c20-3f98-4320-980a-33ac1ef33800.png",
  "qwx7y3z6g5sg_Long_shot_creature_centered_epic_game_CG_cinematic_d601f536-f04d-43d2-80b4-3ac67f1cf49e.png",
  "qwx7y3z6g5sg_Medium_close-up_shot_character_centered_epic_game__3bd7ddbd-57d7-4113-95f9-6d967751b890.png",
  "qwx7y3z6g5sg_Medium_close-up_shot_character_centered_epic_game__5e3beab0-241f-48ea-aa4c-d10e69077f2b.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_0ce004bb-08ba-4a85-95a2-b3880bda37fc.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_42588fb7-e3c3-4aa1-9955-a2171199236b.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_67d291bb-3a5f-4f81-bb5a-701b248e61d8.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_83695d35-115d-48c6-8529-d49076b05569.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_88d2f74f-276f-4452-8507-68136d5f4e66.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_96e302b1-c406-455f-af23-6f466f3254bb.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_b0e61922-c13c-49a6-a5fe-b74a3e9f31e4.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_ba9fd14b-8c57-42a4-a516-da7897bdc3f5.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_d8f185fa-645c-47aa-8db9-ed5f5cef9f1d.png",
  "qwx7y3z6g5sg_Medium_shot_character_centered_epic_game_CG_cinema_fcd313bb-2a7a-45ad-a315-91a2bf186112.png",
  "rogueleha_cursor49_A_close-up_portrait_CU_of_a_female_retro-fut_b45d583f-d10b-4d2b-93fb-cd9bdf8411cd.png",
  "rogueleha_cursor49_A_hyper-realistic_game_CG_cinematic_close-up_49d97668-1845-4ef5-8b8d-0e1f4b3de31e.png",
  "rogueleha_cursor49_An_extreme_close-up_portrait_ECU_focusing_on_94c55c24-fcb0-465a-86aa-91d7fbec7f2e.png",
  "rogueleha_cursor49_An_extreme_close-up_portrait_ECU_of_a_rugged_2ca10866-0374-4595-8823-4c5a39490e33.png",
  "rogueleha_cursor49_An_intense_hyper-realistic_game_CG_close-up__d6f74ce5-f1ac-472e-96b4-372a5eb132de.png"
].map((name, index) => ({
  src: `游戏cg/图片/${name}`,
  title: `游戏画面 ${String(index + 1).padStart(2, "0")}`
}));

const videos = [
  "jimeng-2026-04-07-5751.mp4",
  "jimeng-2026-04-08-7497-Epic game CG cinematic video, slow push-....mp4",
  "jimeng-2026-04-08-9709-The camera remains steady in a mystical ....mp4",
  "jimeng-2026-04-09-3166-3D rendering, photorealistic CG, dark co....mp4",
  "jimeng-2026-04-13-1415.mp4",
  "jimeng-2026-04-13-6216-3D 渲染，超写实 CG，冰雪女王，银发冰冠，冰纹华服，冰碴飞溅，雪花粒子，冷蓝....mp4",
  "jimeng-2026-04-13-8751-3D rendering, photorealistic CG, NO CHAN....mp4",
  "jimeng-2026-04-13-8835-3D rendering, photorealistic CG, Norse t....mp4",
  "jimeng-2026-04-13-9523.mp4",
  "jimeng-2026-04-13-9583-3D rendering, photorealistic CG, STRICTL....mp4",
  "jimeng-2026-04-13-9793-3D 渲染，超写实 CG，冰雪女王，银发冰冠，冰纹华服，冰碴飞溅，雪花粒子，冷蓝....mp4"
].map((name, index) => ({
  src: `游戏cg/视频/${name}`,
  poster: `site-assets/posters/video-${String(index + 1).padStart(2, "0")}.jpg`,
  title: `短视频 ${String(index + 1).padStart(2, "0")}`
}));

const productImages = [
  "电商/1/a1c66b8bcbb50a99660289d018584680.png",
  "电商/1/f8c692cecd3e3984ee694df189c2cec7.png",
  "电商/2/1bf7f22ce21639f2b5c8f6672d2ada87.jpg",
  "电商/2/299980c337ed184cf5ed2f2df92d585b.jpg",
  "电商/2/3d556a2eb4656398a17c47aa7546490a.jpg",
  "电商/2/671d9b66d69ae054022a9e7f62beb90e.jpg",
  "电商/2/6ec6155b66f888b44a26203c2981769d.jpg",
  "电商/2/888f37426060ba8c45b8b9bf350d393c.jpg",
  "电商/2/c79d0389ddb8d2c6d623a3bfadcc0410.jpg",
  "电商/3/53b1eb8b01e7fc65151c0e2a6a1cb0b9.jpg",
  "电商/3/8980a0b020c4fe61cd206bd83e845c70.jpg",
  "电商/3/f7b13b4647a7690026219001af1e849d.jpg",
  "电商/4/974b83e9f285bb35713794187a72c91c.jpg",
  "电商/4/ddab67494250ec143c7e770f8b32d292.jpg",
  "电商/5/1d7b25816544e9c1d447ea39d899ea8d.jpg",
  "电商/5/30b6c2aa681787e61d39df7cbf70311b.jpg",
  "电商/5/94fbfde8c63708106b90c1381553fb12.jpg",
  "电商/5/9c84efb2e48c6881281867358034b243.jpg",
  "电商/5/bee25cd83331df19488ec5cf5a9a6fb6.jpg",
  "电商/6/1676bcbad188144da57d25aaba65ec07.jpg",
  "电商/6/cfd669b1262f3e0f0ddc76d1d8102640.jpg",
  "电商/7/4062513b6bd99a845e8db3f4c8681539.jpg",
  "电商/7/9833876f4368795f71e137f8d46c860e.jpg",
  "电商/7/adeb3955752c3627f6ccf12c2f2e868b.jpg"
].map((src, index) => ({
  src,
  title: `商品图 ${String(index + 1).padStart(2, "0")}`
}));

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector("[data-lightbox-img]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");

function renderImageGallery(selector, items, className, showLabel = false) {
  const gallery = document.querySelector(selector);
  if (!gallery) return;

  gallery.innerHTML = items
    .map(
      (item) => `
        <button class="${className} media-button" type="button" data-lightbox-src="${item.src}" data-lightbox-title="${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="lazy">
          ${showLabel ? `<span>${item.title}</span>` : ""}
        </button>
      `
    )
    .join("");
}

function renderVideos() {
  const gallery = document.querySelector('[data-gallery="videos"]');
  if (!gallery) return;

  gallery.innerHTML = videos
    .map(
      (item) => `
        <article class="video-card">
          <video src="${item.src}" poster="${item.poster}" controls preload="metadata" playsinline></video>
          <span>${item.title}<small>1280×720</small></span>
        </article>
      `
    )
    .join("");
}

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}

function openLightbox(src, title) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxCaption.textContent = title;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

renderImageGallery('[data-gallery="film"]', filmImages, "film-card");
renderImageGallery('[data-gallery="characters"]', characterImages, "character-card", true);
renderImageGallery('[data-gallery="game"]', gameImages, "game-card");
renderImageGallery('[data-gallery="products"]', productImages, "product-card");
renderVideos();
updateHeader();

window.addEventListener("scroll", updateHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-lightbox-src]");
  if (trigger) {
    openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxTitle || "作品预览");
  }
});

document.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});
