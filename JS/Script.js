//
document.addEventListener("DOMContentLoaded", function () {
    const floatingButton = document.getElementById("floating-button");

    // Código para el botón de referencias (existente)
    floatingButton.addEventListener("click", function () {
        const modal = document.createElement("div");
        modal.className = "modal-overlay";

        modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close">×</button>
        <h3>Referencias Bibliográficas</h3>
        <ol id="content-list">
          <li>Drake, F. (1965). The Drake equation. En Current Aspects of Exobiology (pp. 405-412). Pergamon Press.</li>
          <li>Event Horizon Telescope Collaboration. (2022). First Sagittarius A* results. Astrophysical Journal Letters, *930*(2), L12. <a href="https://doi.org/10.3847/2041-8213/ac6674" target="_blank">https://doi.org/10.3847/2041-8213/ac6674</a></li>
          <li>European Space Agency [ESA]. (2021). The Boomerang Nebula: The coolest place in the Universe? <a href="https://www.esa.int/Science_Exploration/Space_Science/Herschel" target="_blank">https://www.esa.int/Science_Exploration/Space_Science/Herschel</a></li>
          <li>Hawking, S. (2018). Brief answers to the big questions. Bantam Books.</li>
          <li>Hubble Space Telescope. (2020). Boomerang Nebula [Photograph]. <a href="https://esahubble.org/images/opo0024a/" target="_blank">https://esahubble.org/images/opo0024a/</a></li>
          <li>NASA. (2019). First image of a black hole [Image]. <a href="https://www.nasa.gov/mission_pages/chandra/images/first-image-of-a-black-hole.html" target="_blank">https://www.nasa.gov/mission_pages/chandra/images/first-image-of-a-black-hole.html</a></li>
          <li>NASA. (2022). What is a black hole? <a href="https://www.nasa.gov/black-holes" target="_blank">https://www.nasa.gov/black-holes</a></li>
          <li>NASA/JPL-Caltech. (2017). Artist's concept of 55 Cancri e [Illustration]. <a href="https://www.jpl.nasa.gov/images/artist-concept-55-cancri-e" target="_blank">https://www.jpl.nasa.gov/images/artist-concept-55-cancri-e</a></li>
          <li>National Geographic. (2023). Andromeda-Milky Way collision. <a href="https://www.nationalgeographic.com/science/article/milky-way-andromeda-collision" target="_blank">https://www.nationalgeographic.com/science/article/milky-way-andromeda-collision</a></li>
          <li>Sagan, C. (1980). Cosmos. Random House.</li>
          <li>SkyView Team. (2023). SkyView app [Mobile application software]. App Store. <a href="https://apps.apple.com/us/app/skyview/id404990064" target="_blank">https://apps.apple.com/us/app/skyview/id404990064</a></li>
          <li>Stellarium Labs. (2023). Stellarium Web. <a href="https://stellarium-web.org" target="_blank">https://stellarium-web.org</a></li>
          <li>Capture the Atlas. (2025). Las mejores fotos de la Vía Láctea [Fotografías]. <a href="https://capturetheatlas.com/es/mejores-fotos-via-lactea/" target="_blank">https://capturetheatlas.com/es/mejores-fotos-via-lactea/</a></li>
        </ol>
      </div>
    `;

        document.body.appendChild(modal);

        modal.querySelector(".modal-close").addEventListener("click", function () {
            document.body.removeChild(modal);
        });

        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });

        modal.querySelectorAll("#content-list a").forEach((link) => {
            link.addEventListener("click", function () {
                document.body.removeChild(modal);
            });
        });
    });

    // Código para el botón "Volver arriba" (siempre visible)
    const backToTopButton = document.createElement('div');
    backToTopButton.id = 'back-to-top';
    backToTopButton.innerHTML = '<button>↑</button>';
    document.body.appendChild(backToTopButton);

    // Función para scroll suave
    backToTopButton.querySelector('button').addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.querySelectorAll('#main-nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            window.scrollTo({
                top: targetElement.offsetTop - 60, // Ajuste para la barra de navegación
                behavior: 'smooth'
            });
        });
    });
});