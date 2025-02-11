<template>
  <ion-page>
    <!-- <ion-header :translucent="true"> -->
    <!--   <ion-toolbar> -->
    <!--     <ion-title>Blank</ion-title> -->
    <!--   </ion-toolbar> -->
    <!-- </ion-header> -->

    <ion-content :fullscreen="true">
      <div class="logo-ionic">
        <img :src="IonicLogo" alt="Logo de Ionic" />
      </div>

      <ion-row
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          background-color: #f4f5f8;
        "
      >
        <ion-col size="12" size-md="10" size-lg="5">
          <ion-row>
            <ion-col>
              <p
                style="
                  font-size: 3rem;
                  text-align: center;
                  font-weight: 500;
                  font-family: Comfortaa-Bold;
                "
              >
                Componentes para tus proyectos de Ionic Framework
              </p>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col>
              <p style="font-size: 1.2rem; text-align: center">
                Agrega mas funcionalidades a tus proyectos de Ionic Framework
                con estos nuevos componentes
              </p>
            </ion-col>
          </ion-row>

          <ion-row style="display: flex; align-items: center">
            <ion-col style="display: flex; justify-content: center">
              <p>Compatible con las variantes:</p>
            </ion-col>

            <ion-col>
              <div style="display: flex; justify-content: space-evenly">
                <div>
                  <ion-button fill="clear">
                    <ion-icon
                      slot="icon-only"
                      :icon="logoVue"
                      style="color: #42b883"
                    ></ion-icon>
                  </ion-button>
                </div>

                <div>
                  <ion-button fill="clear" disabled>
                    <ion-icon
                      slot="icon-only"
                      :icon="logoAngular"
                      style="color: #dd0031"
                    ></ion-icon>
                  </ion-button>
                </div>

                <div>
                  <ion-button fill="clear" disabled>
                    <ion-icon
                      slot="icon-only"
                      :icon="logoReact"
                      style="color: #61dafb"
                    ></ion-icon>
                  </ion-button>
                </div>
              </div>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col style="display: flex; justify-content: center">
              <ion-button
                fill="outline"
                @click="$router.push({ name: 'ComponentsPage' })"
              >
                Docs
                <ion-icon :icon="chevronForwardOutline"></ion-icon>
              </ion-button>
            </ion-col>
          </ion-row>
        </ion-col>
      </ion-row>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
  IonIcon,
  IonButton,
  IonCol,
  IonRow,
} from "@ionic/vue";

// media
import IonicLogo from "@/assets/Ionic.png";
import {
  chevronForwardOutline,
  copyOutline,
  logoAngular,
  logoReact,
  logoVue,
} from "ionicons/icons";
</script>

<style scoped>
.logo-ionic {
  position: absolute;
  top: -350px;
  right: -354px;
  width: 800px;
  height: auto;
}

.logo-ionic img {
  width: 100%;
  height: auto;
  display: block;
  opacity: 30%;
}
</style>
