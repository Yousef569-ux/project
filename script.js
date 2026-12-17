(function () {
  const navigationButton = document.querySelector('.nav-toggle');
  const navigationMenu = document.querySelector('.main-nav');

  if (navigationButton && navigationMenu) {
    navigationButton.addEventListener('click', function () {
      const isMenuOpen = navigationMenu.classList.toggle('open');
      navigationButton.setAttribute('aria-expanded', String(isMenuOpen));
      navigationButton.textContent = isMenuOpen ? '×' : '☰';
    });

    navigationMenu.querySelectorAll('a').forEach(function (navigationLink) {
      navigationLink.addEventListener('click', function () {
        navigationMenu.classList.remove('open');
        navigationButton.setAttribute('aria-expanded', 'false');
        navigationButton.textContent = '☰';
      });
    });
  }

  const currentPageFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (navigationLink) {
    if (navigationLink.getAttribute('href') === currentPageFile) {
      navigationLink.classList.add('active');
    }
  });

  const researchQuestionCopyButton = document.querySelector('[data-copy-question]');
  if (researchQuestionCopyButton) {
    researchQuestionCopyButton.addEventListener('click', async function () {
      const mainResearchQuestion = 'إلى أي مدى تقلل المراجعة البشرية، من خلال التحقق من المصادر والمعلومات، من الأخطاء المعلوماتية التي قد تنتجها أدوات الذكاء الاصطناعي التوليدي عند استخدامها في كتابة بحث مدرسي؟';
      try {
        await navigator.clipboard.writeText(mainResearchQuestion);
        researchQuestionCopyButton.textContent = 'تم نسخ السؤال';
      } catch (copyError) {
        researchQuestionCopyButton.textContent = 'انسخ السؤال من النص';
      }
    });
  }


})();
