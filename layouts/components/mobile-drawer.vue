<template>
  <v-navigation-drawer app v-model="model" width="100%">
    <v-row no-gutters justify="space-between" align="center" class="pl-4 pr-1">
      <span>Printing Center</span>
      <v-btn @click="model = false" icon>
        <v-icon :icon="mdiClose"></v-icon>
      </v-btn>
    </v-row>
    <v-divider></v-divider>
    <v-list>
      <template v-for="item in menu">
        <v-list-group
            v-if="item.children"
            :value="item.title">
          <template v-slot:activator="{ props }">
            <v-list-item
                v-bind="props"
                :title="item.title"
            ></v-list-item>
          </template>

          <template v-for="children in item.children">
            <v-list-group v-if="children.children" :value="children.title">
              <template v-slot:activator="{ props }">
                <v-list-item
                    v-bind="props"
                    :title="children.title"
                ></v-list-item>
              </template>

              <v-list-item
                  v-for="(subChildren, z) in children.children"
                  :key="z"
                  :to="subChildren.to"
                  :title="subChildren.title"
              ></v-list-item>
            </v-list-group>
            <v-list-item
                :to="children.to"
                v-else>
              <v-list-item-title>{{ children.title }}</v-list-item-title>
            </v-list-item>
          </template>
        </v-list-group>
        <v-list-item v-else :to="item.to">
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import data from '~/api/menu.js'
import {mdiClose} from '@mdi/js';

const menu = ref(data);
</script>

<script>
import hasModel from "~/mixins/hasModel";

export default {
  mixins: [hasModel]
}
</script>

<style>
.v-navigation-drawer {
  width: 100vw;
}
</style>