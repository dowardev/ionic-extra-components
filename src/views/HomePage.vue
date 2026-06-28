<template>
  <ion-content>
    <ion-row>
      <ion-col size="12" size-md="8" size-lg="6">
        <CardCode
          :code="codeSnippet"
          language="typescript"
          :lineNumbers="true"
          :showCopyButton="true"
          @copy="handleCopy"
        >
          <template #title>Ejemplo de código</template>
        </CardCode>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="12" size-md="8" size-lg="6">
        <CardCode
          :code="pythonSnippet"
          language="python"
          :lineNumbers="false"
          :showCopyButton="true"
        />
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="12" size-md="8" size-lg="6">
        <ListComponent
          :input="{ label: 'Nuevo elemento', placeholder: 'Escribe algo...' }"
          :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
          :elements="['Item 1', 'Item 2', 'Item 3']"
        />
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="12" size-md="8" size-lg="6">
        <ListComponent
          mode="todo"
          :input="{ label: 'Nueva tarea', placeholder: '¿Qué necesitas hacer?' }"
          :button="{ text: 'Agregar', fill: 'solid', color: 'success' }"
          :elements="[
            { checked: false, value: 'Tarea 1' },
            { checked: true, value: 'Tarea completada' },
            { checked: false, value: 'Tarea 3' },
          ]"
        />
      </ion-col>
    </ion-row>
  </ion-content>
</template>

<script setup lang="ts">
import { IonContent } from "@ionic/vue";
import CardCode from "../lib/componentes/vue/CardCode.vue";
import ListComponent from "../lib/componentes/vue/ListComponent.vue";

const codeSnippet = `interface Usuario {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
}

async function obtenerUsuarios(): Promise<Usuario[]> {
  const respuesta = await fetch("/api/usuarios");
  const datos: Usuario[] = await respuesta.json();
  return datos.filter((u) => u.activo);
}

obtenerUsuarios().then((usuarios) => {
  console.log(usuarios);
});`;

const pythonSnippet = `def fibonacci(n: int) -> list[int]:
    """Genera la secuencia de Fibonacci hasta n."""
    secuencia = [0, 1]
    while len(secuencia) < n:
        secuencia.append(secuencia[-1] + secuencia[-2])
    return secuencia

resultado = fibonacci(10)
print(f"Fibonacci: {resultado}")`;

function handleCopy(code: string) {
  console.log("Código copiado:", code);
}
</script>
