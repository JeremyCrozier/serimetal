import Swiper from "swiper";
import { Mousewheel, Navigation, Pagination } from "swiper/modules";

(function ($, window) {
    "use strict";

    let lastFocus = null;
    let closing = false;
    let gallerySwiper = null;

    function modal() {
        return $("#realisation-modal");
    }

    function dialog() {
        return modal().find(".realisation-modal__dialog");
    }

    function currentSlug() {
        return new URLSearchParams(window.location.search).get("realisation") || "";
    }

    function show($element) {
        $element.removeAttr("hidden").css("display", "");
    }

    function hide($element) {
        $element.attr("hidden", "hidden").css("display", "none");
    }

    function findLink(slug) {
        return $("a[data-realisation]").filter(function () {
            return this.getAttribute("data-realisation") === slug;
        }).first();
    }

    function backgroundUrl(link) {
        const style = link.getAttribute("style") || "";
        const match = style.match(/url\(\s*(['"]?)(.*?)\1\s*\)/i);

        return match ? match[2] : "";
    }

    function mediaUrls($link) {
        const raw = $link.attr("data-images");
        let urls = [];

        if (raw) {
            try {
                const parsed = JSON.parse(raw);

                if (Array.isArray(parsed)) {
                    urls = parsed.filter(function (url) {
                        return typeof url === "string" && url !== "";
                    });
                }
            } catch (error) {
                urls = [];
            }
        }

        if (urls.length) {
            return urls;
        }

        const background = backgroundUrl($link.get(0));

        return background ? [background] : [];
    }

    function isVideo(url) {
        return /\.(mp4|webm|ogg|ogv|mov|m4v)(\?|#|$)/i.test(url);
    }

    function mediaSlide(url, title) {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";

        if (isVideo(url)) {
            const video = document.createElement("video");
            video.controls = true;
            video.playsInline = true;
            video.preload = "metadata";
            video.src = url;
            slide.appendChild(video);
            return slide;
        }

        const image = document.createElement("img");
        image.alt = title;
        image.src = url;
        slide.appendChild(image);
        return slide;
    }

    function blockColor($link) {
        return $.trim($link.closest(".block-loop").attr("data-color") || "");
    }

    function setDialogColor(color) {
        const node = dialog().get(0);

        if (!node) {
            return;
        }

        if (color) {
            node.style.setProperty("--page-color", color);
            return;
        }

        node.style.removeProperty("--page-color");
    }

    function destroyGallery() {
        const $panel = dialog();
        const root = $panel.find(".realisation-modal__gallery").get(0);

        if (root) {
            root.querySelectorAll("video").forEach(function (video) {
                video.pause();
                video.removeAttribute("src");
                video.load();
            });
        }

        if (gallerySwiper) {
            gallerySwiper.destroy(true, true);
            gallerySwiper = null;
        }

        $panel.find(".swiper-wrapper").empty();
        hide($panel.find(".realisation-modal__gallery"));
        hide($panel.find(".realisation-modal__nav"));
    }

    function mountGallery(urls, title) {
        destroyGallery();

        if (!urls.length) {
            return;
        }

        const $gallery = dialog().find(".realisation-modal__gallery");
        const $nav = dialog().find(".realisation-modal__nav");
        const wrapper = $gallery.find(".swiper-wrapper").get(0);

        urls.forEach(function (url) {
            wrapper.appendChild(mediaSlide(url, title));
        });

        show($gallery);
        show($nav);

        window.requestAnimationFrame(function () {
            if (!modal().hasClass("is-open") || !$gallery.is(":visible")) {
                return;
            }

            gallerySwiper = new Swiper($gallery.get(0), {
            modules: [Navigation, Pagination, Mousewheel],
            slidesPerView: 1,
            spaceBetween: 40,
            watchOverflow: true,
            speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400,
            navigation: {
                prevEl: $nav.find(".swiper-prev").get(0),
                nextEl: $nav.find(".swiper-next").get(0)
            },
            pagination: {
                el: $nav.find(".swiper-pagination").get(0),
                type: "progressbar"
            },
            mousewheel: {
                forceToAxis: true,
                releaseOnEdges: true
            },
            on: {
                slideChange: function (swiper) {
                    swiper.el.querySelectorAll("video").forEach(function (video) {
                        video.pause();
                    });
                }
            }
        });
        });
    }

    function resetPanel() {
        const $panel = dialog();

        setDialogColor("");
        $panel.removeAttr("data-slug");
        $panel.find(".realisation-modal__title").text("");
        destroyGallery();
    }

    function fillPanel($link, slug) {
        const $panel = dialog();
        const title = $.trim($link.find(".heading-medium").first().text());

        resetPanel();
        setDialogColor(blockColor($link));
        $panel.attr("data-slug", slug);
        $panel.find(".realisation-modal__title").text(title);

        return {
            title: title,
            urls: mediaUrls($link)
        };
    }

    function showShell() {
        const $modal = modal();

        if (!$modal.length) {
            return;
        }

        if (!$modal.hasClass("is-open")) {
            lastFocus = window.document.activeElement;
        }

        $modal.removeAttr("hidden").addClass("is-open");
        window.document.body.classList.add("has-realisation-modal");
    }

    function hideShell() {
        destroyGallery();
        modal().attr("hidden", "hidden").removeClass("is-open");
        window.document.body.classList.remove("has-realisation-modal");

        const trigger = lastFocus;
        lastFocus = null;

        // Focus after the click that closed the modal, so it cannot activate the card underneath.
        window.setTimeout(function () {
            if (trigger && typeof trigger.focus === "function") {
                trigger.focus();
            }
        }, 0);
    }

    function showMissing() {
        resetPanel();
        dialog().find(".realisation-modal__title").text("Réalisation introuvable");
        showShell();
        dialog().find(".realisation-modal__close").trigger("focus");
    }

    function openModal(slug, historyMode, $source) {
        const $modal = modal();

        slug = String(slug || "");

        if (!$modal.length || !slug) {
            return;
        }

        if (historyMode === "push" && currentSlug() === slug && $modal.hasClass("is-open")) {
            return;
        }

        if (historyMode === "push" && currentSlug() !== slug) {
            const url = new URL(window.location.href);
            url.searchParams.set("realisation", slug);
            window.history.pushState({ realisationModal: true, slug: slug }, "", url);
        }

        const $link = $source && $source.length ? $source : findLink(slug);

        if (!$link.length) {
            showMissing();
            return;
        }

        const media = fillPanel($link, slug);
        showShell();
        mountGallery(media.urls, media.title);
        dialog().find(".realisation-modal__close").trigger("focus");
    }

    function clearRealisationParam() {
        const url = new URL(window.location.href);

        if (!url.searchParams.has("realisation")) {
            return;
        }

        url.searchParams.delete("realisation");
        window.history.replaceState(null, "", url);
    }

    function closeModal() {
        if (closing || (!modal().hasClass("is-open") && !currentSlug())) {
            return;
        }

        // Hide before touching history. history.back() reopened the modal when the
        // same click reached the card under the overlay.
        closing = true;
        hideShell();
        clearRealisationParam();

        window.setTimeout(function () {
            closing = false;
        }, 0);
    }

    function trapFocus(event) {
        if (event.key !== "Tab") {
            return;
        }

        const nodes = dialog().find("button, a[href], input, textarea, select, video").filter(":visible").get();

        if (!nodes.length) {
            return;
        }

        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = window.document.activeElement;

        if (event.shiftKey && (active === first || !dialog()[0].contains(active))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    }

    $(function () {
        if (currentSlug()) {
            openModal(currentSlug(), "none");
        }
    });

    $(window).on("popstate", function () {
        if (closing) {
            return;
        }

        const slug = currentSlug();

        if (slug) {
            openModal(slug, "none");
            return;
        }

        if (modal().hasClass("is-open")) {
            hideShell();
        }
    });

    $(document).on("click", "a[data-realisation]", function (event) {
        if (closing) {
            event.preventDefault();
            return;
        }

        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.which !== 1) {
            return;
        }

        event.preventDefault();
        openModal($(this).attr("data-realisation"), "push", $(this));
    });

    $(document).on("click", "[data-realisation-close]", function (event) {
        event.preventDefault();
        closeModal();
    });

    $(document).on("keydown", function (event) {
        if (!modal().hasClass("is-open")) {
            return;
        }

        if (event.key === "Escape") {
            event.preventDefault();
            closeModal();
            return;
        }

        trapFocus(event);
    });
}(jQuery, window));
