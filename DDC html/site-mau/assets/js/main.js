$('.content-slide').slick({
    dots: true,
    infinite: false,
    speed: 300,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: false,
                dots: true
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true
            }
        }
    ]
});

$('.slide-it-event')
    .on('beforeChange', function () {
        $('.slide-it-event .slick-track').css('margin-left', '0');
    })
    .slick({
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1.65,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1.65
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.acc-item');

    items.forEach((item, index) => {
        const content = item.querySelector('.acc-content');
        if (index === 0) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });

    items.forEach(item => {
        const header = item.querySelector('.acc-header');
        const content = item.querySelector('.acc-content');

        header.addEventListener('click', () => {
            items.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.acc-content').style.maxHeight = null;
                }
            });

            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = null;
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.address-map-it');
    const maps = document.querySelectorAll('.box-view-map .view-map');

    if (!items.length || !maps.length) return;

    function activateMap(mapId) {
        items.forEach(i => i.classList.remove('active'));
        maps.forEach(m => m.classList.remove('active'));

        const activeItem = document.querySelector('.address-map-it[data-map="' + mapId + '"]');
        const activeMap = document.querySelector('.view-map[data-map="' + mapId + '"]');

        if (activeItem) activeItem.classList.add('active');
        if (activeMap) activeMap.classList.add('active');
    }

    items.forEach(item => {
        item.addEventListener('click', function () {
            const mapId = this.getAttribute('data-map');
            activateMap(mapId);
        });
    });

    activateMap(items[0].getAttribute('data-map'));
});



document.addEventListener('click', function (e) {
    const toggleBtn = e.target.closest('.bar-menu-mb');
    const menu = document.querySelector('.header-menu-mb');

    if (!toggleBtn || !menu) return;

    menu.classList.toggle('active');
});