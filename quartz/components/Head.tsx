import { i18n } from "../i18n"
import { FullSlug, getFileExtension, joinSegments, pathToRoot } from "../util/path"
import { CSSResourceToStyleElement, JSResourceToScriptElement } from "../util/resources"
import { googleFontHref, googleFontSubsetHref } from "../util/theme"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { unescapeHTML } from "../util/escape"

export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
    ctx,
  }: QuartzComponentProps) => {
    const titleSuffix = cfg.pageTitleSuffix ?? ""
    const title =
      (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(fileData.description?.trim() ?? i18n(cfg.locale).propertyDefaults.description)

    const { css, js, additionalHead } = externalResources

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const path = url.pathname as FullSlug
    const baseDir = fileData.slug === "404" ? path : pathToRoot(fileData.slug!)
    const iconPath = joinSegments(baseDir, "static/icon.png")

    // Url of current page
    const socialUrl =
      fileData.slug === "404" ? url.toString() : joinSegments(url.toString(), fileData.slug!)

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`

    const coreStylesheet = css[0]?.content
    const coreScript = js.find(
      (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external",
    )

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        {coreStylesheet && <link rel="preload" href={coreStylesheet} as="style" />}
        {coreScript && coreScript.contentType === "external" && (
          <link rel="preload" href={coreScript.src} as="script" />
        )}
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
            {cfg.theme.typography.title && (
              <link rel="stylesheet" href={googleFontSubsetHref(cfg.theme, cfg.pageTitle)} />
            )}
          </>
        )}
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script dangerouslySetInnerHTML={{ __html: "(function(){var T=150;function closeBox(now){var b=document.getElementById('img-lightbox');if(!b)return;document.body.style.overflow='';if(now===true){b.remove();return}b.id='';b.style.opacity='0';setTimeout(function(){b.remove()},T)}function openBox(src){closeBox(true);var touch=window.matchMedia('(hover: none)').matches;var b=document.createElement('div');b.id='img-lightbox';b.setAttribute('role','dialog');b.setAttribute('aria-label','Image viewer');b.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.88);overflow:auto;cursor:zoom-out;opacity:0;transition:opacity '+T+'ms ease;-webkit-overflow-scrolling:touch';var base='display:block;height:auto;margin:0 auto;background:#fff;';var fit=base+'width:100%;max-width:1100px;cursor:'+(touch?'zoom-out':'zoom-in');var big=base+'width:200%;max-width:2200px;cursor:zoom-out';var i=document.createElement('img');i.src=src;i.alt='';i.style.cssText=fit;var zoomed=false;var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Close image');x.textContent='×';x.style.cssText='position:fixed;top:12px;right:16px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;font-size:26px;line-height:40px;padding:0;cursor:pointer';x.addEventListener('click',function(e){e.stopPropagation();closeBox()});i.addEventListener('click',function(e){if(touch)return;e.stopPropagation();var r=i.getBoundingClientRect();var fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;zoomed=!zoomed;i.style.cssText=zoomed?big:fit;var n=i.getBoundingClientRect();b.scrollLeft+=n.left+fx*n.width-e.clientX;b.scrollTop+=n.top+fy*n.height-e.clientY});b.addEventListener('click',function(){closeBox()});b.appendChild(i);b.appendChild(x);document.body.appendChild(b);document.body.style.overflow='hidden';requestAnimationFrame(function(){b.style.opacity='1'})}function tapToOpenImages(){closeBox(true);document.querySelectorAll('article img').forEach(function(img){if(img.dataset.tapOpen||img.closest('a'))return;img.dataset.tapOpen='1';img.style.cursor='zoom-in';img.addEventListener('click',function(){openBox(img.currentSrc||img.src)})})}document.addEventListener('keydown',function(e){if(e.key==='Escape')closeBox()});document.addEventListener('nav',tapToOpenImages);document.addEventListener('DOMContentLoaded',tapToOpenImages)})();" }} />
        <meta name="robots" content="noindex, nofollow" />

        <meta name="og:site_name" content={cfg.pageTitle}></meta>
        <meta property="og:title" content={title} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image:alt" content={description} />

        {!usesCustomOgImage && (
          <>
            <meta property="og:image" content={ogImageDefaultPath} />
            <meta property="og:image:url" content={ogImageDefaultPath} />
            <meta name="twitter:image" content={ogImageDefaultPath} />
            <meta
              property="og:image:type"
              content={`image/${getFileExtension(ogImageDefaultPath) ?? "png"}`}
            />
          </>
        )}

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={socialUrl}></meta>
            <meta property="twitter:url" content={socialUrl}></meta>
          </>
        )}

        <link rel="icon" href={iconPath} />
        <meta name="description" content={description} />
        <meta name="generator" content="Quartz" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData)
          } else {
            return resource
          }
        })}
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
