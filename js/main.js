$(document).ready(function () {

  // ===== Lightbox — פתיחת תמונה מוגדלת =====
  // יצירת אלמנט overlay דינמי
  const overlay = $('<div id="lightbox-overlay"></div>').css({
    display: 'none',
    position: 'fixed',
    top: 0, left: 0,
    width: '100%', height: '100%',
    background: 'rgba(0,0,0,0.88)',
    zIndex: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'zoom-out'
  });

  const lightboxImg = $('<img>').css({
    maxWidth: '92vw',
    maxHeight: '88vh',
    borderRadius: '10px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
    display: 'block'
  });

  const closeBtn = $('<button>✕</button>').css({
    position: 'absolute',
    top: '18px',
    left: '22px',
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    cursor: 'pointer',
    lineHeight: 1
  });

  overlay.append(lightboxImg).append(closeBtn);
  $('body').append(overlay);

  // פתיחה בלחיצה על תמונה בגלריה
  $(document).on('click', '.gallery-grid img, .flowers-preview img', function () {
    const src = $(this).attr('src');
    const alt = $(this).attr('alt') || '';
    lightboxImg.attr('src', src).attr('alt', alt);
    overlay.css('display', 'flex').hide().fadeIn(220);
  });

  // סגירה
  overlay.on('click', function () {
    overlay.fadeOut(180);
  });

  closeBtn.on('click', function (e) {
    e.stopPropagation();
    overlay.fadeOut(180);
  });

  // סגירה עם Escape
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') overlay.fadeOut(180);
  });

  // ===== אנימציית כניסה לכרטיסיות =====
  if ($('.trail-card').length) {
    $('.trail-card').each(function (i) {
      $(this).css({ opacity: 0, transform: 'translateY(30px)' });
      setTimeout(() => {
        $(this).animate({ opacity: 1 }, 350);
        $(this).css('transform', 'translateY(0)');
      }, i * 120);
    });
  }

});
