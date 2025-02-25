<template>
  <ComponentDocs :props="props" :anatomy="anatomy">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "cardExpandOptions.introduction.title" })
              }}</b>
              {{
                getTranslation({
                  key: "cardExpandOptions.introduction.description",
                })
              }}
            </ion-text>
          </p>
        </ion-col>
      </ion-row>
    </template>

    <template #examples>
      <!-- example -->
      <section>
        <!-- use -->
        <ion-row>
          <ion-col>
            <h2>
              {{ getTranslation({ key: "cardExpandOptions.examples.usage" }) }}
            </h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>{{
                  getTranslation({ key: "cardExpandOptions.examples.default" })
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.defaultDescription",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand :expanded="basicPhraseExpanded">
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="basicPhraseExpanded = !basicPhraseExpanded"
                        >
                          <ion-col size="10"> Frase: </ion-col>

                          <ion-col size="2"> {{ basicPhrase }} </ion-col>
                        </ion-row>
                      </template>

                      <template #content>
                        <ion-item
                          button
                          @click="
                            basicPhrase = 'lorem';
                            basicPhraseExpanded = false;
                          "
                        >
                          <ion-label>Lorem</ion-label>
                        </ion-item>

                        <ion-item
                          button
                          @click="
                            basicPhrase = 'ipsum';
                            basicPhraseExpanded = false;
                          "
                        >
                          <ion-label>ipsum</ion-label>
                        </ion-item>
                      </template>
                    </CardOptionsExpand>
                  </ion-col>
                </ion-row>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand :expanded="basicTasksExpanded">
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="basicTasksExpanded = !basicTasksExpanded"
                        >
                          <ion-col size="10"> Tareas </ion-col>
                        </ion-row>
                      </template>

                      <template #content>
                        <ion-item
                          v-for="(task, indexTask) in basicTasks"
                          :key="indexTask"
                          button
                          @click="task.checked = !task.checked"
                        >
                          <ion-checkbox
                            slot="start"
                            :checked="task.checked"
                          ></ion-checkbox>
                          <ion-label>{{ task.task }}</ion-label>
                        </ion-item>
                      </template>
                    </CardOptionsExpand>
                  </ion-col>
                </ion-row>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    <code>
                      &lt;template&gt; &lt;ion-page&gt; &lt;div&gt;
                      &lt;ion-row&gt; &lt;ion-col&gt; &lt;CardOptionsExpand
                      :expanded=&quot;phraseCardExpanded&quot;&gt; &lt;template
                      #header&gt; &lt;ion-row style=&quot;cursor: pointer&quot;
                      class=&quot;ion-padding&quot;
                      @click=&quot;phraseCardExpanded =
                      !phraseCardExpanded&quot; &gt; &lt;ion-col
                      size=&quot;10&quot;&gt; Frase: &lt;/ion-col&gt;
                      &lt;ion-col size=&quot;2&quot;&gt;
                      {{ phraseSelected }} &lt;/ion-col&gt; &lt;/ion-row&gt;
                      &lt;/template&gt; &lt;template #content&gt; &lt;ion-item
                      button @click=&quot; phraseSelected = 'lorem';
                      phraseCardExpanded = false; &quot; &gt;
                      &lt;ion-label&gt;Lorem&lt;/ion-label&gt; &lt;/ion-item&gt;
                      &lt;ion-item button @click=&quot; phraseSelected =
                      'ipsum'; phraseCardExpanded = false; &quot; &gt;
                      &lt;ion-label&gt;ipsum&lt;/ion-label&gt; &lt;/ion-item&gt;
                      &lt;/template&gt; &lt;/CardOptionsExpand&gt;
                      &lt;/ion-col&gt; &lt;/ion-row&gt; &lt;ion-row&gt;
                      &lt;ion-col&gt; &lt;CardOptionsExpand
                      :expanded=&quot;tasksCardExpanded&quot;&gt; &lt;template
                      #header&gt; &lt;ion-row style=&quot;cursor: pointer&quot;
                      class=&quot;ion-padding&quot;
                      @click=&quot;tasksCardExpanded = !tasksCardExpanded&quot;
                      &gt; &lt;ion-col size=&quot;10&quot;&gt; Tareas
                      &lt;/ion-col&gt; &lt;/ion-row&gt; &lt;/template&gt;
                      &lt;template #content&gt; &lt;ion-item v-for=&quot;(task,
                      indexTask) in tasks&quot; :key=&quot;indexTask&quot;
                      button @click=&quot;task.checked = !task.checked&quot;
                      &gt; &lt;ion-checkbox slot=&quot;start&quot;
                      :checked=&quot;task.checked&quot;
                      &gt;&lt;/ion-checkbox&gt; &lt;ion-label&gt;{{
                        task.task
                      }}&lt;/ion-label&gt; &lt;/ion-item&gt; &lt;/template&gt;
                      &lt;/CardOptionsExpand&gt; &lt;/ion-col&gt;
                      &lt;/ion-row&gt; &lt;/div&gt; &lt;/ion-page&gt;
                      &lt;/template&gt; &lt;script setup lang=&quot;ts&quot;&gt;
                      import { IonPage } from &quot;@ionic/vue&quot;; import {
                      CardOptionsExpand } from
                      &quot;ionic-extra-components&quot;; import { ref } from
                      &quot;vue&quot;; const phraseCardExpanded = ref(false);
                      const phraseSelected = ref(&quot;&quot;); const
                      tasksCardExpanded = ref(false); const tasks = ref([ {
                      checked: false, task: &quot;Tarea 1&quot; }, { checked:
                      true, task: &quot;Tarea 2&quot; }, { checked: false, task:
                      &quot;Tarea 3&quot; }, ]); &lt;/script&gt;
                    </code>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- border -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>{{
                  getTranslation({
                    key: "cardExpandOptions.examples.border.title",
                  })
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.border.description",
                        })
                      }}
                    </ion-text>
                  </p>

                  <a
                    href="https://ionicframework.com/docs/theming/colors"
                    target="_blank"
                  >
                    <p>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.border.documentation",
                        })
                      }}
                    </p>
                  </a>
                </section>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand
                      :border="{
                        active: true,
                        type: 'solid',
                        color: 'primary',
                      }"
                      :expanded="cardBorderSolidExpanded"
                    >
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="
                            cardBorderSolidExpanded = !cardBorderSolidExpanded
                          "
                        >
                          <ion-col size="10"> Tareas </ion-col>
                        </ion-row>
                      </template>

                      <template #content>
                        <ion-item
                          v-for="(task, indexTask) in basicTasks"
                          :key="indexTask"
                          button
                          @click="task.checked = !task.checked"
                        >
                          <ion-checkbox
                            slot="start"
                            :checked="task.checked"
                          ></ion-checkbox>
                          <ion-label>{{ task.task }}</ion-label>
                        </ion-item>
                      </template>
                    </CardOptionsExpand>
                  </ion-col>
                </ion-row>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand
                      :expanded="cardBorderAnimatedExpanded"
                      :border="{
                        active: cardBorderAnimatedExpanded,
                        type: 'animated',
                        color: 'danger',
                      }"
                    >
                      <template #header>
                        <ion-item
                          button
                          :lines="cardBorderAnimatedExpanded ? 'full' : 'none'"
                          @click="
                            cardBorderAnimatedExpanded =
                              !cardBorderAnimatedExpanded
                          "
                        >
                          <ion-label>Continuar?</ion-label>
                        </ion-item>
                      </template>

                      <template #content>
                        <ion-item
                          button
                          @click="cardBorderAnimatedExpanded = false"
                        >
                          <ion-label color="danger">Si</ion-label>
                        </ion-item>

                        <ion-item
                          button
                          @click="cardBorderAnimatedExpanded = false"
                        >
                          <ion-label>No</ion-label>
                        </ion-item>
                      </template>
                    </CardOptionsExpand>
                  </ion-col>
                </ion-row>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    <code>
                      &lt;template&gt; &lt;ion-page&gt; &lt;div&gt;
                      &lt;ion-row&gt; &lt;ion-col&gt; &lt;CardOptionsExpand
                      :border=&quot;{ active: true, type: 'solid', color:
                      'primary', }&quot;
                      :expanded=&quot;cardBorderSolidExpanded&quot; &gt;
                      &lt;template #header&gt; &lt;ion-row style=&quot;cursor:
                      pointer&quot; class=&quot;ion-padding&quot;
                      @click=&quot;cardBorderSolidExpanded =
                      !cardBorderSolidExpanded&quot; &gt; &lt;ion-col
                      size=&quot;10&quot;&gt; Tareas &lt;/ion-col&gt;
                      &lt;/ion-row&gt; &lt;/template&gt; &lt;template
                      #content&gt; &lt;ion-item v-for=&quot;(task, indexTask) in
                      tasks&quot; :key=&quot;indexTask&quot; button
                      @click=&quot;task.checked = !task.checked&quot; &gt;
                      &lt;ion-checkbox slot=&quot;start&quot;
                      :checked=&quot;task.checked&quot;
                      &gt;&lt;/ion-checkbox&gt; &lt;ion-label&gt;{{
                        task.task
                      }}&lt;/ion-label&gt; &lt;/ion-item&gt; &lt;/template&gt;
                      &lt;/CardOptionsExpand&gt; &lt;/ion-col&gt;
                      &lt;/ion-row&gt; &lt;ion-row&gt; &lt;ion-col&gt;
                      &lt;CardOptionsExpand
                      :expanded=&quot;cardBorderAnimatedExpanded&quot;
                      :border=&quot;{ active: cardBorderAnimatedExpanded, type:
                      'animated', color: 'danger', }&quot; &gt; &lt;template
                      #header&gt; &lt;ion-item button
                      :lines=&quot;cardBorderAnimatedExpanded ? 'full' :
                      'none'&quot; @click=&quot; cardBorderAnimatedExpanded =
                      !cardBorderAnimatedExpanded &quot; &gt;
                      &lt;ion-label&gt;Continuar?&lt;/ion-label&gt;
                      &lt;/ion-item&gt; &lt;/template&gt; &lt;template
                      #content&gt; &lt;ion-item button
                      @click=&quot;cardBorderAnimatedExpanded = false&quot;&gt;
                      &lt;ion-label
                      color=&quot;danger&quot;&gt;Si&lt;/ion-label&gt;
                      &lt;/ion-item&gt; &lt;ion-item button
                      @click=&quot;cardBorderAnimatedExpanded = false&quot;&gt;
                      &lt;ion-label&gt;No&lt;/ion-label&gt; &lt;/ion-item&gt;
                      &lt;/template&gt; &lt;/CardOptionsExpand&gt;
                      &lt;/ion-col&gt; &lt;/ion-row&gt; &lt;/div&gt;
                      &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                      lang=&quot;ts&quot;&gt; import { IonPage } from
                      &quot;@ionic/vue&quot;; import { CardOptionsExpand } from
                      &quot;ionic-extra-components&quot;; import { ref } from
                      &quot;vue&quot;; const cardBorderSolidExpanded =
                      ref(false); const cardBorderAnimatedExpanded = ref(false);
                      const tasks = ref([ { checked: false, task: &quot;Tarea
                      1&quot; }, { checked: true, task: &quot;Tarea 2&quot; }, {
                      checked: false, task: &quot;Tarea 3&quot; }, ]);
                      &lt;/script&gt;
                    </code>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </section>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import {
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
} from "@ionic/vue";
import { computed, ref } from "vue";

// components
import { CardOptionsExpand, CardCode } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
import { logoVue } from "ionicons/icons";
// end components

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
const basicPhrase = ref("");
const basicPhraseExpanded = ref(false);
const basicTasksExpanded = ref(false);
const basicTasks = ref([
  { checked: false, task: "Tarea 1" },
  { checked: true, task: "Tarea 2" },
  { checked: false, task: "Tarea 3" },
]);
const cardBorderSolidExpanded = ref(false);
const cardBorderAnimatedExpanded = ref(false);

// unitul vars
const phraseSelected = "";
const task = "" as unknown;
// end vars

// life
const props = computed(() => [
  {
    name: getTranslation({ key: "cardExpandOptions.props.border.name" }),
    description: getTranslation({
      key: "cardExpandOptions.props.border.description",
    }),
    attribute: "border",
    type: "object",
    default: JSON.stringify({
      active: false,
      type: "solid",
      color: "primary",
    }),
  },
  {
    name: getTranslation({ key: "cardExpandOptions.props.expanded.name" }),
    description: getTranslation({
      key: "cardExpandOptions.props.expanded.description",
    }),
    attribute: "expanded",
    type: "boolean",
    default: "false",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "header",
    description: getTranslation({
      key: "cardExpandOptions.anatomy.header.description",
    }),
    name: getTranslation({ key: "cardExpandOptions.anatomy.header.name" }),
  },
  {
    attribute: "content",
    description: getTranslation({
      key: "cardExpandOptions.anatomy.content.description",
    }),
    name: getTranslation({ key: "cardExpandOptions.anatomy.content.name" }),
  },
]);
// end life

// functions
function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
.sect-component-description {
  margin-bottom: 16px;
}
</style>
