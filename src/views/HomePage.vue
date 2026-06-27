<template>
  <div style="height: 100%; background: var(--ion-background-color, #ffffff)">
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
  </div>
</template>

<script setup lang="ts">
import CardCode from "../lib/componentes/vue/CardCode.vue";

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
