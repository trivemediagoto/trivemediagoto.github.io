  window.addEventListener('load', function() {
    var array = {};

    var globalNavi = {};


    var menuItems = document.querySelectorAll('.pageright__nav__list li');


    menuItems.forEach(function(menuItem) {
      var anchor = menuItem.querySelector('a');
      if (anchor) {
        var href = anchor.getAttribute('href');
        if (href) {
          array[href] = document.querySelector(href).offsetTop - 10;
          globalNavi[href] = anchor;
        }
      }
    });

    var menuLinks = document.querySelectorAll('.pageright__nav__list li a');

    function updateCurrentSection() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      var currentSection = null;

      for (var key in array) {
        if (scrollTop >= array[key]) {
          currentSection = key;
        }
      }

      if (currentSection) {
        menuLinks.forEach(function(link) {
          link.classList.remove('is_active');
        });
        globalNavi[currentSection].classList.add('is_active');
      }
    }

    updateCurrentSection();

    window.addEventListener('scroll', function() {
      updateCurrentSection();
    });
  });
document.addEventListener("scroll", function () {
  const drawer = document.querySelector(".gallery__search__drawer");
  const footer = document.querySelector(".gallery_breadcrumbs");

  if (!drawer || !footer) return;

  const footerTop = footer.offsetTop; // フッターの上端の位置
  const drawerHeight = drawer.offsetHeight;
  const scrollY = window.scrollY;

  // drawer の開始位置（固定を始める基準）
  const startTop = 0; // ページ最上部から追従開始するなら 0

  if (scrollY + drawerHeight >= footerTop) {
    // フッターにぶつかったら absolute
    drawer.style.position = "absolute";
    drawer.style.top = (footerTop - drawerHeight) + "px";
  } else if (scrollY > startTop) {
    // 追従状態
    drawer.style.position = "fixed";
    drawer.style.top = "0";
  } else {
    // 最初の位置
    drawer.style.position = "absolute";
    drawer.style.top = startTop + "px";
  }
});
