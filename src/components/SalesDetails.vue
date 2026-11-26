<template>
  <div class="sales-details">
    <!-- Choix de la période -->
    <div class="d-flex flex-wrap align-center ga-1 mt-2">
      <v-chip
        v-for="p in periodes"
        :key="p.mois"
        size="small"
        :color="periodeActive === p.mois ? 'primary' : undefined"
        @click="choisirPeriode(p.mois)"
      >
        {{ p.libelle }}
      </v-chip>
    </div>

    <!-- Lignes de vente -->
    <v-data-table
      class="mt-2"
      :headers="tableHeaders"
      :items="lignes"
      :loading="loading"
      loading-text="Chargement des ventes..."
      :no-data-text="error || 'Aucune vente sur la période sélectionnée'"
      :items-per-page="10"
      height="400"
      fixed-header
      :sort-by="[{ key: 'date_vente', order: 'desc' }]"
      item-value="cle"
      density="compact"
      hover
    >
      <template #item.date_vente="{ item }">
        {{ formatDate(item.date_vente) }}
      </template>
      <template #item.gl_etablissement="{ item }">
        <span :title="item.etablissement">{{ item.gl_etablissement }}</span>
      </template>
      <template #item.quantite="{ item }">
        <v-chip size="x-small" :color="item.quantite < 0 ? 'error' : 'primary'" variant="tonal">
          {{ item.quantite }}
        </v-chip>
      </template>
    </v-data-table>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import axios from 'axios';
import store from '@/store';

// Props
const props = defineProps({
  p_code_article: {
    type: String,
    required: true
  },
  p_codeabarre: {
    type: String
  },
  // Code(s) établissement : null = tous les magasins
  p_etablissement: {
    type: [String, Array],
    default: null
  },
  // Période par défaut en mois
  p_mois: {
    type: Number,
    default: 3
  }
});

// Période
const toISODate = (d) => {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().substring(0, 10);
};
const debutPeriode = (mois) => {
  const d = new Date();
  d.setMonth(d.getMonth() - mois);
  return toISODate(d);
};
const periodes = [
  { mois: 1, libelle: '1 mois' },
  { mois: 3, libelle: '3 mois' },
  { mois: 6, libelle: '6 mois' },
  { mois: 12, libelle: '12 mois' }
];
const periodeActive = ref(props.p_mois);

const choisirPeriode = (mois) => {
  periodeActive.value = mois;
  fetchData();
};

// États
const lignes = ref([]);
const loading = ref(false);
const error = ref(null);

// En-têtes du tableau
const tableHeaders = [
  { title: 'Date', key: 'date_vente', sortable: true, align: 'center' },
  { title: 'Magasin', key: 'gl_etablissement', sortable: true, align: 'center' },
  { title: 'Ean13', key: 'cab_secondaire', sortable: true, align: 'center' },
  { title: 'Couleur', key: 'couleur', sortable: false, align: 'center' },
  { title: 'Qté', key: 'quantite', sortable: true, align: 'center' },
  { title: 'Total TTC', key: 'gl_totalttc', sortable: true, align: 'center' },
  { title: 'Remise', key: 'motif_remise', sortable: true, align: 'center' }
];

// Helpers
const num = (v) => {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
};
const formatDate = (v) =>
  v ? new Date(v).toLocaleDateString('fr-FR', { timeZone: 'UTC' }) : '-';

// Récupération des données
const fetchData = async () => {
  if (!props.p_code_article) return;
  try {
    loading.value = true;
    error.value = null;

    const etablissement = props.p_etablissement
      ? [].concat(props.p_etablissement)
      : null;

    const response = await axios.post(
      'https://my.edisac.com/api/statistics/search_ventes',
      {
        date_debut: debutPeriode(periodeActive.value),
        date_fin: toISODate(new Date()),
        date_debut_exclu: null,
        date_fin_exclu: null,
        gp_tiers: null,
        gl_etablissement: etablissement,
        code_acheteur: null,
        codepole: null,
        ga_libreart1: null,
        code_theme: null,
        ga_familleniv1: null,
        ga_familleniv2: null,
        ga_familleniv3: null,
        ga_codearticle: props.p_code_article.substring(0, 12),
        codebarre: props.p_codeabarre || null,
        cab_secondaire: null,
        gl_collection: null,
        motif_remise: null,
        emailing: null,
        numTel: null,
        email: null,
        orderby: null,
        limit: null
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${store.state.user.token}`
        }
      }
    );
    if (response.data.statut === 'erreur') {
      throw new Error(response.data.message || 'Erreur lors du chargement des ventes');
    }

    const table = response.data.tiersTable ?? response.data.stats?.tiersTable ?? [];
    
    lignes.value = table.map((l) => ({
      ...l,
      cle: `${l.numero}-${l.gl_numligne}`,
      quantite: num(l.gl_qtestock)
    }));
  } catch (err) {
    lignes.value = [];
    error.value = err.message || 'Erreur lors du chargement des ventes';
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

watch(
  () => [props.p_code_article, props.p_codeabarre, props.p_etablissement],
  fetchData,
  { deep: true }
);
</script>

<style scoped>
.v-chip {
  font-weight: 500;
}

/* fixed-header impose un fond opaque (couleur "surface") aux en-têtes : on fixe la couleur voulue */
.sales-details :deep(.v-table--fixed-header > .v-table__wrapper > table > thead > tr > th) {
  background: #f5f5f5 !important;
  font-weight: 600;
}
</style>
