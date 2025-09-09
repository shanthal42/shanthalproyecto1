
window.onload = function () {
  // Primer botón: cambiar solo el texto (sin borrar botones)
  const boton1 = document.querySelector(".btn-primary");
  boton1.addEventListener("click", function () {
    const parrafos = document.querySelectorAll(".texto-botones-inferior p");
    parrafos.forEach((p, i) => {
      p.textContent = `Lorem ipsum dolor sit amet. In reprehenderit earum sit galisum nihil sed natus illum! Eum optio doloremque ut placeat necessitatibus qui voluptate quod ea alias harum eos harum expedita ut asperiores culpa At nihil delectus. Et blanditiis minima hic porro placeat qui omnis voluptas quo veritatis neque et totam perspiciatis.

Ut sunt omnis id illum obcaecati et tempore recusandae. Rem sint nobis id veniam voluptatem et voluptas corporis 33 quae corporis At autem odio. Eum fugiat voluptatem ut impedit officia in illo rerum eum eligendi inventore. Ex voluptatum doloribus ad obcaecati dolor aut vero nulla At expedita tenetur et dicta cumque ad ipsam iure.

Et voluptatem dolor qui internos dolor in beatae aperiam. Aut quibusdam maxime quo molestias corrupti ut adipisci numquam ut voluptate dicta qui dolor eius qui odit saepe. ${i + 1}`;
    });
  });

  // Segundo botón: cambiar colores de fondo, texto y menú
  const boton2 = document.querySelector(".btn-secondary");
  boton2.addEventListener("click", function () {
    document.body.style.backgroundColor = "black";   // Fondo negro
    document.body.style.color = "white";             // Texto blanco

    // Cambiar color de los enlaces del menú
    const enlaces = document.querySelectorAll(".menu_hor li a");
    enlaces.forEach(a => {
      a.style.color = "white";   // Texto blanco en menú
    });
  });
};