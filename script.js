// 页面加载完成后添加滚动淡入与回到顶部交互
document.addEventListener("DOMContentLoaded", function () {
  var sections = document.querySelectorAll(".section, .hero");
  sections.forEach(function (el) {
    el.classList.add("fade-in");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    sections.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    sections.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  console.log("个人主页加载完成");
});
