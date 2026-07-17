<template>
  <slot name="introduction">{{
    getTranslation({ key: "componentDocs.introduction" })
  }}</slot>
  <slot v-if="!showPlayground" name="examples">{{
    getTranslation({ key: "componentDocs.examples" })
  }}</slot>
  <slot v-else name="playground" />

  <!-- anatomy -->
  <section v-if="props.anatomy.length">
    <ion-row>
      <ion-col>
        <h2>{{ getTranslation({ key: "componentDocs.anatomy" }) }}</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(item, indexAnatomy) in props.anatomy" :key="indexAnatomy">
      <ion-col>
        <ion-card class="border-1">
          <ion-card-header>
            <ion-card-title>
              <h3>{{ item.name }}</h3>
            </ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <!-- attribute -->
            <ion-list>
              <p>
                <b>{{ getTranslation({ key: "componentDocs.attribute" }) }}</b>
              </p>

              <p>{{ item.attribute }}</p>
              <hr class="style1" />

              <p>
                <b>{{
                  getTranslation({ key: "componentDocs.description" })
                }}</b>
              </p>

              <p>{{ item.description }}</p>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </section>

  <!-- props -->
  <section v-if="props.props.length">
    <ion-row>
      <ion-col>
        <h2>{{ getTranslation({ key: "componentDocs.properties" }) }}</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(table, index) in props.props" :key="index">
      <ion-col>
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>
                  {{ table.name }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <ion-list>
                  <p>
                    <b>{{
                      getTranslation({ key: "componentDocs.description" })
                    }}</b>
                  </p>
                  <p>{{ table.description }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{
                      getTranslation({ key: "componentDocs.attribute" })
                    }}</b>
                  </p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.type" }) }}</b>
                  </p>
                  <p>{{ table.type }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{
                      getTranslation({ key: "componentDocs.default" })
                    }}</b>
                  </p>
                  <p>{{ table.default }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-col>
    </ion-row>
  </section>
</template>

<script setup lang="ts">
import { IonRow, IonCol } from "@ionic/vue";
import { withDefaults, defineProps, inject, ref, type Ref } from "vue";
// Removed useI18n since t is no longer used

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// injected state
const showPlayground = inject('showPlayground', ref(false)) as Ref<boolean>;

interface AnatomyItem {
  attribute: string;
  description: string;
  name: string;
}

interface PropsTableItem {
  name: string;
  description: string;
  attribute: string;
  type: string;
  default: string;
}

const props = withDefaults(
  defineProps<{
    anatomy?: AnatomyItem[];
    props?: PropsTableItem[];
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    props: () => [] as PropsTableItem[],
  },
);

// functions
function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>
