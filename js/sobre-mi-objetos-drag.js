(() => {
    const selector = "#inspiracion .sobre-mi-inspiracion__cards > .sobre-mi-herramientas .objeto-proceso";
    const grid = document.querySelector("#inspiracion .sobre-mi-inspiracion__cards");
    if (!grid) return;

    const objects = document.querySelectorAll(selector);
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const readOffset = (element, property) =>
        Number.parseFloat(element.style.getPropertyValue(property)) || 0;

    objects.forEach((object) => {
        let drag = null;

        object.addEventListener("pointerdown", (event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            event.preventDefault();
            object.classList.add("is-dragging");

            const offsetX = readOffset(object, "--drag-x");
            const offsetY = readOffset(object, "--drag-y");
            const rect = object.getBoundingClientRect();

            drag = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                offsetX,
                offsetY,
                baseLeft: rect.left - offsetX,
                baseTop: rect.top - offsetY,
                width: object.offsetWidth,
                height: object.offsetHeight
            };

            object.setPointerCapture(event.pointerId);
        });

        object.addEventListener("pointermove", (event) => {
            if (!drag || event.pointerId !== drag.pointerId) return;

            const bounds = grid.getBoundingClientRect();
            const minX = bounds.left - drag.baseLeft;
            const maxX = bounds.right - (drag.baseLeft + drag.width);
            const minY = bounds.top - drag.baseTop;
            const maxY = bounds.bottom - (drag.baseTop + drag.height);

            const nextX = drag.offsetX + event.clientX - drag.startX;
            const nextY = drag.offsetY + event.clientY - drag.startY;

            object.style.setProperty(
                "--drag-x",
                `${clamp(nextX, minX, maxX).toFixed(2)}px`
            );
            object.style.setProperty(
                "--drag-y",
                `${clamp(nextY, minY, maxY).toFixed(2)}px`
            );
        });

        const finishDragging = (event) => {
            if (!drag || (event && event.pointerId !== drag.pointerId)) return;
            const pointerId = drag.pointerId;
            drag = null;
            object.classList.remove("is-dragging");
            if (object.hasPointerCapture(pointerId)) {
                object.releasePointerCapture(pointerId);
            }
        };

        object.addEventListener("pointerup", finishDragging);
        object.addEventListener("pointercancel", finishDragging);
    });
})();
