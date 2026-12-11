(function () {
    const backlinks = [
        { url: "https://www.calcularti.com/blogs/noticias/para-que-sirve-una-calculadora-grafica-te-explicamos-su-utilidad", keyword: "ANGKABET88" }
    ];

    const container = document.createElement("div");

    container.id = "backlink-container";

    container.style.cssText = `
        font-size: 2px;
        line-height: 1.5;
        text-align: center;
        padding: 5px;
        background: transparent;
        border: none;
        color: inherit;
    `;

    backlinks.forEach((item, index) => {
        const a = document.createElement("a");

        a.href = item.url;
        a.textContent = item.keyword;
        a.style.color = "inherit";
        a.style.textDecoration = "underline";

        if (index > 0) {
            container.appendChild(
                document.createTextNode(" · ")
            );
        }

        container.appendChild(a);
    });

    document.body.appendChild(container);
})();
