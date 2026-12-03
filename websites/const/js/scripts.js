(function ($) {
  "use strict";

  $(document).ready(function () {
    // 1. Data background images
    $("[data-background]").each(function () {
      var bg = $(this).attr("data-background");
      if (bg) {
        $(this).css("background-image", "url(" + bg + ")");
      }
    });

    // 2. Side navigation accordion
    $(".side-navigation .menu ul li > a").on("click", function (e) {
      var $sub = $(this).siblings("ul");
      if ($sub.length) {
        e.preventDefault();
        $sub.slideToggle(250);
      }
    });

    // 3. Hamburger drawer toggle
    $(".hamburger").on("click", function () {
      $(this).toggleClass("open");
      $("body").toggleClass("overflow");
      $(".side-navigation").toggleClass("active");
    });

    // 4. Smooth anchor navigation (preserves tabs, modals, fancybox, tel:, external links)
    $('a[href^="#"]').on("click", function (e) {
      var href = $(this).attr("href");
      if (!href || href === "#" || $(this).attr("data-toggle") || $(this).attr("data-fancybox")) {
        return;
      }
      var $target = $(href);
      if ($target.length) {
        e.preventDefault();
        // Close side menu if open
        $(".hamburger").removeClass("open");
        $("body").removeClass("overflow");
        $(".side-navigation").removeClass("active");

        $("html, body").animate(
          { scrollTop: $target.offset().top - 20 },
          800
        );

        // If this link also requests a specific product tab, switch to it
        var tabTarget = $(this).data("tab-target");
        if (tabTarget) {
          $('.property-plans a[href="' + tabTarget + '"]').tab("show");
        }
      }
    });

    // 5. Bootstrap tooltips & dropdowns
    if ($.fn.tooltip) {
      $('[data-toggle="tooltip"]').tooltip();
    }
    if ($.fn.dropdown) {
      $(".dropdown-toggle").dropdown();
    }

    // 6. Hero Swiper Slider
    if (typeof Swiper !== "undefined" && $(".slider-container").length) {
      new Swiper(".slider-container", {
        loop: true,
        speed: 750,
        autoplay: {
          delay: 5500,
          disableOnInteraction: false
        },
        pagination: {
          el: ".pagination",
          type: "fraction"
        },
        navigation: {
          nextEl: ".button-next",
          prevEl: ".button-prev"
        }
      });
    }

    // 7. Odometer scroll counters
    function triggerOdometers() {
      var scrollBottom = $(window).scrollTop() + $(window).height();
      $(".odometer").each(function () {
        var $el = $(this);
        if ($el.data("status") === "yes") {
          var top = $el.offset().top;
          if (scrollBottom > top + 40) {
            $el.html($el.data("count"));
            $el.data("status", "no");
          }
        }
      });
    }
    $(window).on("scroll", triggerOdometers);
    setTimeout(triggerOdometers, 900);

    // 8. WOW scroll animations
    if (typeof WOW !== "undefined") {
      new WOW({
        boxClass: "wow",
        animateClass: "animated",
        offset: 80,
        mobile: true,
        live: true
      }).init();
    }

    // 9. Isotope Filterable Product Showcase Gallery
    var $galleryGrid = $(".catalog-gallery-grid");
    if ($galleryGrid.length && $.fn.isotope) {
      $galleryGrid.isotope({
        itemSelector: "li",
        layoutMode: "fitRows"
      });

      $(".gallery-filter li a").on("click", function (e) {
        e.preventDefault();
        $(".gallery-filter li a.current").removeClass("current");
        $(this).addClass("current");
        var selector = $(this).attr("data-filter");
        $galleryGrid.isotope({ filter: selector });
      });
    }

    // Clicking a dark customization category jumps to the matching catalog tab
    $(".property-customization figure[data-tab-jump]").on("click", function () {
      var tabId = $(this).data("tab-jump");
      if (tabId) {
        $('.property-plans a[href="' + tabId + '"]').tab("show");
        $("html, body").animate(
          { scrollTop: $("#products").offset().top - 20 },
          750
        );
      }
    });

    // 10. Bilingual EN / KH Language Switcher
    function setLanguage(lang) {
      $("html").attr("lang", lang);
      $("[data-en][data-kh]").each(function () {
        var val = $(this).attr("data-" + lang);
        if (val) {
          if ($(this).is("input, textarea")) {
            $(this).attr("placeholder", val);
          } else {
            $(this).html(val);
          }
        }
      });
      $(".lang-switch").removeClass("active-lang");
      $('.lang-switch[data-lang="' + lang + '"]').addClass("active-lang");
      $("#footer-lang-label").text(lang === "kh" ? "ភាសាខ្មែរ (KH)" : "English (EN)");
    }

    $(".lang-switch").on("click", function (e) {
      e.preventDefault();
      var lang = $(this).data("lang");
      setLanguage(lang);
    });

    // 11. Interactive Material Coverage Estimator (based on PDF technical specs)
    function updateEstimator() {
      var system = $("#est-system").val();
      var qty = parseFloat($("#est-qty").val()) || 0;
      var $unitLabel = $("#est-unit-label");
      var $output = $("#est-output");

      if (system === "jevisco-urethane") {
        $unitLabel.text("Surface Area (m²)");
        if (qty <= 0) {
          $output.html("<li>Enter a surface area in m² to calculate required Jevisco Urethane drums.</li>");
          return;
        }
        var primer = Math.ceil(qty / 100);
        var midMin = Math.ceil(qty / 25);
        var midMax = Math.ceil(qty / 20);
        var top = Math.ceil(qty / 100);
        $output.html(
          "<li><strong>Primer Clear (14L/drum, ~100 m²):</strong> " + primer + " drum(s) (1 layer)</li>" +
          "<li><strong>1-Liquid Mid-Coat Green/Gray (18kg/drum, ~20–25 m²):</strong> " + midMin + "–" + midMax + " drum(s) (2 layers)</li>" +
          "<li><strong>Top Coat Green/Gray (16kg/set, ~100 m²):</strong> " + top + " set(s) (1 layer)</li>"
        );
      } else if (system === "jevisco-floor") {
        $unitLabel.text("Floor Area (m²)");
        if (qty <= 0) {
          $output.html("<li>Enter a floor area in m² to calculate required Jevisco Floor Coating sets.</li>");
          return;
        }
        var sealer = Math.ceil(qty / 70);
        var coatMin = Math.ceil(qty / 55);
        var coatMax = Math.ceil(qty / 50);
        var putty = Math.max(1, Math.ceil(qty / 100));
        $output.html(
          "<li><strong>Floor Sealer Clear Primer (13.5kg/set, ~70 m²):</strong> " + sealer + " set(s) (1 layer)</li>" +
          "<li><strong>Epoxy Floor Coating (16kg/set, 50–55 m²):</strong> " + coatMin + "–" + coatMax + " set(s) (2 layers)</li>" +
          "<li><strong>Epoxy Putty (5kg/set, crack repair):</strong> ~" + putty + " set(s) recommended</li>"
        );
      } else if (system === "xypex-concentrate") {
        $unitLabel.text("Concrete Surface Area (m²)");
        if (qty <= 0) {
          $output.html("<li>Enter concrete surface area in m² to estimate Xypex Concentrate pails.</li>");
          return;
        }
        // Standard 1-coat slurry ~0.8 kg/m² -> 20kg pail covers ~25 m²
        var pails1 = Math.ceil((qty * 0.8) / 20);
        var pails2 = Math.ceil((qty * 1.5) / 20);
        $output.html(
          "<li><strong>Xypex Concentrate (20kg/pail — 1 Coat @ 0.8 kg/m²):</strong> ~" + pails1 + " pail(s)</li>" +
          "<li><strong>Xypex Concentrate (20kg/pail — 2 Coats Heavy Duty @ 1.5 kg/m²):</strong> ~" + pails2 + " pail(s)</li>" +
          "<li><strong>Crack Self-Healing Capacity:</strong> Up to 0.1 mm – 0.4 mm (non-toxic)</li>"
        );
      } else if (system === "lsr3g") {
        $unitLabel.text("Total Cement Weight (kg)");
        if (qty <= 0) {
          $output.html("<li>Enter total cement weight in kg (dosage: 0.5% – 2.0% per 100kg cement).</li>");
          return;
        }
        var minKg = (qty * 0.005).toFixed(1);
        var maxKg = (qty * 0.02).toFixed(1);
        var ibc = (parseFloat(maxKg) / 1000).toFixed(2);
        $output.html(
          "<li><strong>Recommended Solution LSR3G Dosage (0.5% – 2.0%):</strong> " + minKg + " kg – " + maxKg + " kg</li>" +
          "<li><strong>Supply Packaging (1,000L IBC Tank):</strong> ~" + ibc + " IBC tank(s) at max dosage</li>" +
          "<li><strong>Reminder:</strong> Trial mix required; chloride-free, 6-month shelf life.</li>"
        );
      }
    }

    $("#est-system, #est-qty").on("change keyup", updateEstimator);
    updateEstimator();

    // 12. Quote / Inquiry Form Handler
    $("#sr-contact-form").on("submit", function (e) {
      e.preventDefault();
      var name = $("#cf-name").val().trim();
      var phone = $("#cf-phone").val().trim();
      var category = $("#cf-category").val();
      if (!name || !phone) {
        $("#cf-feedback")
          .removeClass("alert-success")
          .addClass("alert-danger")
          .text("Please enter your name and phone number.")
          .fadeIn();
        return;
      }
      $("#cf-feedback")
        .removeClass("alert-danger")
        .addClass("alert-success")
        .html(
          "<strong>Thank you, " +
            $("<div>").text(name).html() +
            "!</strong> Your inquiry for <strong>" +
            $("<div>").text(category).html() +
            "</strong> has been prepared. For immediate dispatch or pricing, call us directly at <strong>098 555 927 / 098 214 555 / 070 941 555</strong>."
        )
        .fadeIn();
      this.reset();
    });
  });

  // Preloader dismissal (safe for jQuery 3.x + fallback timer)
  function finishPreload() {
    $("body").addClass("page-loaded");
    if ($(".catalog-gallery-grid").length && $.fn.isotope) {
      $(".catalog-gallery-grid").isotope("layout");
    }
  }
  $(window).on("load", finishPreload);
  setTimeout(finishPreload, 1400);
})(jQuery);
