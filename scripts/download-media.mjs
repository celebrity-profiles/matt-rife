import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = process.cwd();
const outputDir = join(root, "public", "media");

const assets = [
  {
    file: "tour-poster.jpg",
    sources: [
      "https://public.laylo.com/resized_drop_images/20251114-a880dfbf89e4_1280.jpeg",
      "https://images.discovery-prod.axs.com/2026/04/uploadedimage_69e7ba6ebf82f.jpg"
    ]
  },
  {
    file: "tour-poster-alt.jpg",
    sources: [
      "https://images.discovery-prod.axs.com/2026/04/uploadedimage_69e7ba6ebf82f.jpg",
      "https://public.laylo.com/resized_drop_images/20251114-a880dfbf89e4_1280.jpeg"
    ]
  },
  {
    file: "homecoming-banner.jpg",
    sources: [
      "https://mattrifeofficial.com/wp-content/uploads/2026/11/Static_Outdoor-Columbus_1400x400_MattRife_2027_Regional_Venue_Date.jpg",
      "https://images.discovery-prod.axs.com/2026/04/uploadedimage_69e7ba6ebf82f.jpg"
    ]
  },
  {
    file: "tour-portrait.jpg",
    sources: [
      "https://cdn.i-scmp.com/sites/default/files/styles/768x768/public/d8/images/canvas/2023/11/28/1c02eed8-985c-4ccf-ac78-fb315e9c5f32_0fecb37c.jpg?itok=wofM_14a&v=1701156044",
      "https://s.hdnux.com/photos/01/33/14/43/23906542/5/rawImage.jpg",
      "https://images.entertainment.ie/media/original_1lKwXYaZ9hxro6cIuuaOkqdaAdS.jpg?h=768&q=low&w=1280"
    ]
  },
  {
    file: "live-portrait.jpg",
    sources: [
      "https://cloudfront-us-east-1.images.arcpublishing.com/thedailybeast/IWYJ5NXN4JM7TE3IY4BHJNAAGE.jpg",
      "https://media.glamourmagazine.co.uk/photos/655cc82e7768e3c3ca49a83f/1%3A1/pass/MATT%2520RIFE%2520112123%2520MRSS_Unit_01403R.jpg",
      "https://s.hdnux.com/photos/01/33/14/43/23906542/5/rawImage.jpg"
    ]
  },
  {
    file: "festival-portrait.jpg",
    sources: [
      "https://s.hdnux.com/photos/01/33/14/43/23906542/5/rawImage.jpg",
      "https://images.entertainment.ie/media/original_1lKwXYaZ9hxro6cIuuaOkqdaAdS.jpg?h=768&q=low&w=1280"
    ]
  },
  {
    file: "video-christmas.jpg",
    sources: [
      "https://i.ytimg.com/vi/n-QllIHjJns/maxresdefault.jpg",
      "https://i.ytimg.com/vi/n-QllIHjJns/hqdefault.jpg"
    ]
  },
  {
    file: "video-pred.jpg",
    sources: [
      "https://i.ytimg.com/vi/bdye9hNEe8c/maxresdefault.jpg",
      "https://i.ytimg.com/vi/bdye9hNEe8c/hqdefault.jpg"
    ]
  },
  {
    file: "video-records.jpg",
    sources: [
      "https://i.ytimg.com/vi/ksmZA_XZ1G8/maxresdefault.jpg",
      "https://i.ytimg.com/vi/ksmZA_XZ1G8/hqdefault.jpg"
    ]
  },
  {
    file: "video-outdoors.jpg",
    sources: [
      "https://i.ytimg.com/vi/cbSccTKPPjM/maxresdefault.jpg",
      "https://i.ytimg.com/vi/cbSccTKPPjM/hqdefault.jpg"
    ]
  },
  {
    file: "product-tour-tee.png",
    productPage: "https://shop.mattrifeofficial.com/products/matt-rife-26-world-tour-exclusive-t-shirt",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/a80cc9454104ffd69573868d326146a0.png?v=1773167734&width=1066",
      "https://shop.mattrifeofficial.com/cdn/shop/files/a80cc9454104ffd69573868d326146a0.png?width=800"
    ]
  },
  {
    file: "product-camo-crew.png",
    productPage: "https://shop.mattrifeofficial.com/products/matt-rife-stay-golden-2026-world-tour-camo-crew",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/ebb816855e5fee1c6b9acc862a1fe8b1.png?v=1773273942&width=1066",
      "https://shop.mattrifeofficial.com/cdn/shop/files/ebb816855e5fee1c6b9acc862a1fe8b1.png?width=800"
    ]
  },
  {
    file: "product-diner-crew.png",
    productPage: "https://shop.mattrifeofficial.com/products/rife-s-diner-crewneck",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/752db73fc57209ee3db0c84d2cb17990.png?v=1773167723&width=1000"
    ]
  },
  {
    file: "product-cowboy-tote.png",
    productPage: "https://shop.mattrifeofficial.com/products/stay-golden-cowboy-tote",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/9d51cc3f3b5b14b1e7e699bfef803ca4.png?v=1773167747&width=1000"
    ]
  },
  {
    file: "product-black-tour-tee.png",
    productPage: "https://shop.mattrifeofficial.com/products/stay-golden-tour-black-t-shirt",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/Stay_Golden_Tee_FB.png?v=1744223336&width=1000"
    ]
  },
  {
    file: "product-greek-crew.png",
    productPage: "https://shop.mattrifeofficial.com/products/rife-greek-grey-crewneck",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/IMG_0880.png?v=1744223055&width=1000"
    ]
  },
  {
    file: "product-club-tee.webp",
    productPage: "https://shop.mattrifeofficial.com/products/club-rife-tee-black",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/HOODIE-GRN-FRONT-2_0002_TEE-BLKFRONTcopy_a5e3ce90-34ea-487c-91cf-cc8b991af0e9.webp?v=1748903918&width=1066"
    ]
  },
  {
    file: "product-club-hat.webp",
    productPage: "https://shop.mattrifeofficial.com/products/club-rife-oval-hat",
    sources: [
      "https://shop.mattrifeofficial.com/cdn/shop/files/Hat-Oval-Black_a8e1fcf6-252d-48d6-b98c-788818c93a18.webp?v=1748903970&width=1066"
    ]
  }
];

function validImage(buffer) {
  if (buffer.length < 3000) return false;
  const b = buffer;
  const jpeg = b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const png = b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
  const webp = b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP";
  return jpeg || png || webp;
}

await mkdir(outputDir, { recursive: true });
let success = 0;
const failures = [];

for (const asset of assets) {
  let saved = false;
  for (const source of asset.sources) {
    try {
      const response = await fetch(source, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; MattRifeSiteMediaBot/1.0)",
          "Accept": "image/png,image/jpeg,image/webp,*/*;q=0.8"
        },
        signal: AbortSignal.timeout(25000)
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!validImage(bytes)) throw new Error("Response was not a supported image (" + (response.headers.get("content-type") || "unknown type") + ", " + bytes.length + " bytes)");
      const destination = join(outputDir, asset.file);
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, bytes);
      console.log("Saved public/media/" + asset.file + " (" + bytes.length + " bytes) from " + new URL(source).hostname);
      success++;
      saved = true;
      break;
    } catch (error) {
      console.warn("Source failed for " + asset.file + ": " + source + " — " + error.message);
    }
  }
  if (!saved && asset.productPage) {
    try {
      const productResponse = await fetch(asset.productPage + ".js", {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; MattRifeSiteMediaBot/1.0)",
          "Accept": "application/json,text/plain,*/*"
        },
        signal: AbortSignal.timeout(20000)
      });
      if (!productResponse.ok) throw new Error("Product data HTTP " + productResponse.status);
      const productData = await productResponse.json();
      const productImages = [
        ...(Array.isArray(productData.images) ? productData.images : []),
        productData.featured_image
      ].filter(Boolean).map(value => String(value).startsWith("//") ? "https:" + value : String(value));
      for (const source of productImages) {
        try {
          const response = await fetch(source, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; MattRifeSiteMediaBot/1.0)",
              "Accept": "image/png,image/jpeg,image/webp,*/*;q=0.8",
              "Referer": "https://shop.mattrifeofficial.com/"
            },
            signal: AbortSignal.timeout(20000)
          });
          if (!response.ok) throw new Error("Image HTTP " + response.status);
          const bytes = Buffer.from(await response.arrayBuffer());
          if (!validImage(bytes)) throw new Error("Unsupported format " + (response.headers.get("content-type") || "unknown"));
          const destination = join(outputDir, asset.file);
          await writeFile(destination, bytes);
          console.log("Saved " + asset.file + " from current Shopify product data (" + bytes.length + " bytes).");
          success++;
          saved = true;
          break;
        } catch (error) {
          console.warn("Shopify image candidate failed for " + asset.file + ": " + error.message);
        }
      }
    } catch (error) {
      console.warn("Could not resolve current Shopify image for " + asset.file + ": " + error.message);
    }
  }
  if (!saved) {
    // Keep a previously downloaded, verified local image when the remote store blocks a refresh.
    try {
      const existing = await readFile(join(outputDir, asset.file));
      if (validImage(existing)) {
        console.log("Kept existing verified local image public/media/" + asset.file + " (" + existing.length + " bytes); all remote refresh sources were unavailable.");
        success++;
        saved = true;
      }
    } catch {
      // No previous file exists; it remains a required download failure below.
    }
  }
  if (!saved) failures.push(asset.file);
}

console.log("Downloaded " + success + " of " + assets.length + " image assets.");
const requiredFiles = new Set([
  "tour-poster.jpg", "homecoming-banner.jpg", "tour-portrait.jpg",
  "live-portrait.jpg", "festival-portrait.jpg",
  "product-tour-tee.png", "product-camo-crew.png", "product-diner-crew.png",
  "product-cowboy-tote.png", "product-black-tour-tee.png", "product-greek-crew.png",
  "product-club-tee.webp", "product-club-hat.webp"
]);
const missingRequired = failures.filter(file => requiredFiles.has(file));
if (missingRequired.length) {
  throw new Error("Required site images failed to download; refusing to publish empty media slots: " + missingRequired.join(", "));
}
if (success < 13) {
  throw new Error("Only " + success + " assets downloaded; refusing to publish a media-empty website. Failed: " + failures.join(", "));
}
if (failures.length) {
  console.warn("Optional image thumbnails could not be downloaded: " + failures.join(", "));
}
