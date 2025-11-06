<template>
    <div class="text-center pa-4">
      <v-btn @click="dialog = true">
        Open Dialog
      </v-btn>
  
      <v-dialog
        v-model="dialog"
        width="auto"
      >
        <v-card
          
        ><table>
      
          <tbody>
            <tr>
            <th   width="100"  > Image</th>
            <th>Nom Appel</th>
            <th>Réf fourn</th>
            <th>Désignation</th>
            <th>Collection</th>
            <th>Dépot</th>
            <th>Mag</th>
            <th>Prix</th>

            </tr>
            <tr>
            <td   width="100" >image</td>
            <td>{{ references[Object.keys(references)[0]].reference_y2 }}</td>
            <td>{{ references[Object.keys(references)[0]].ref_fourn }}</td>
            <td>{{ references[Object.keys(references)[0]].designation }}</td>
            <td> 
                <select name="collections" id="collections" v-model="collectionRef">
                    <option  v-for="key in collections">{{key}}</option>
                </select>
            </td>
            <td></td>
            <td></td>
            <td> <input type="text" id="name" name="name"  :value="references[Object.keys(references)[0]].vte_euro" size="2"  />  €</td>
            </tr>
            <tr>
            <td width="100" ></td>
            <td colspan="20">{{references[Object.keys(references)[0]].dimension}}/{{references[Object.keys(references)[0]].poidsnet}} </td>
            <td colspan="20"></td>
            </tr>
            </tbody>
        </table>

          <template v-slot:actions>
            <v-btn
              class="ms-auto"
              text="Ok"
              @click="dialog = false"
            ></v-btn>
          </template>
        </v-card>
      </v-dialog>
    </div>
</template>
<script setup>
import {onMounted,computed, ref, watch} from 'vue'
    const props= defineProps({
    references:Object
  })
  const dialog=ref(false)
</script>