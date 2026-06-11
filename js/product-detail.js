(function ($) {


       if($(".product_efficiency_slider").length) {
            const focusItemSlider = new Swiper('.product_efficiency_slider', {
                clickable:'true',
                slidesPerView: "1",
                spaceBetween: 16,
                // loop: true,
                navigation: {
                    prevEl: ".prev-btn-efficiency",
                    nextEl: ".next-btn-efficiency"
                },
                // pagination: {
                //     el: ".focus__item_pagination",
                //     clickable: true,
                // },
                breakpoints: {
                    320: {
                        slidesPerView: 1,
                    },
                    600: {
                        slidesPerView: 2,
                    },
                    992: {
                        slidesPerView: 3,
                    },
                    1200: {
                        slidesPerView: 4,
                    },
                }
            });
        }


})(jQuery);