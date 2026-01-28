$(document).ready(function () {

    // Cargar tareas al iniciar
    cargarTareas();

    //Añadir tareas
    $("#addTask").click(function () {
        let texto = $("#taskInput").val();
        if (texto === "") {
            return;
        }

        let tarea = `
            <li class="list-group-item">
                <span class="task-text">${texto}</span>
                <div>
                    <button class="btn btn-success btn-sm complete">Completar</button>
                    <button class="btn btn-warning btn-sm edit">Editar</button>
                    <button class="btn btn-danger btn-sm delete">Eliminar</button>
                </div>
            </li>
        `;

        $("#taskList").append(tarea);
        $("#taskInput").val("");
        guardarTareas();
    });

    //Completar tareas
    $(document).on("click", ".complete", function () {
        $(this).closest("li").toggleClass("completed");
        guardarTareas();
    });

    //Eliminar tareas
    $(document).on("click", ".delete", function () {
        $(this).closest("li").remove();
        guardarTareas();
    });

    //Editar tareas
    $(document).on("click", ".edit", function () {
        let span = $(this).closest("li").find(".task-text");
        let nuevoTexto = prompt("Edita la tarea:", span.text());

        if (nuevoTexto !== null && nuevoTexto !== "") {
            span.text(nuevoTexto);
            guardarTareas();
        }
    });

    // Filtros
    $("#filterAll").click(function () {
        $("#taskList li").show();
    });

    $("#filterCompleted").click(function () {
        $("#taskList li").hide();
        $(".completed").show();
    });

    $("#filterPending").click(function () {
        $("#taskList li").show();
        $(".completed").hide();
    });

});

//  Guardar Localstorage
function guardarTareas() {
    let tareas = [];

    $("#taskList li").each(function () {
        tareas.push({
            texto: $(this).find(".task-text").text(),
            completada: $(this).hasClass("completed")
        });
    });

    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Cargar Localstorage
function cargarTareas() {
    let tareas = JSON.parse(localStorage.getItem("tareas"));

    if (tareas) {
        tareas.forEach(tarea => {
            let clase = tarea.completada ? "completed" : "";

            let li = `
                <li class="list-group-item ${clase}">
                    <span class="task-text">${tarea.texto}</span>
                    <div>
                        <button class="btn btn-success btn-sm complete">Completar</button>
                        <button class="btn btn-warning btn-sm edit">Editar</button>
                        <button class="btn btn-danger btn-sm delete">Eliminar</button>
                    </div>
                </li>
            `;

            $("#taskList").append(li);
        });
    }
}