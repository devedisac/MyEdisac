<template>
    <v-car>
        <v-row>
            <v-col >
                <v-sheet :elevation="10"  :width="200" >
                    <v-toolbar color="primary" height="30"><v-toolbar-title>Bon n°2021 du test</v-toolbar-title></v-toolbar>
                    <v-card-text>
                        <v-row>

                            <v-col cols="12" md="6">
                                <h3 >numéro</h3>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-sheet>
            </v-col>
        </v-row>
        <v-row>
            <v-col cols="12" md="6">
            
                <v-sheet :elevation="10"  :width="500" style="margin-top: 0.5em;">
                    <v-toolbar color="primary" height="30"><v-toolbar-title>Magasin</v-toolbar-title></v-toolbar>
                    <!-- <h5>Magasin</h5> -->
                    <v-card-text>
                        <v-row>
                            <v-col> <h3> Magasin:</h3></v-col>
                            <v-col> <h3>{{magasin}}</h3> </v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Vendeur</h3></v-col>
                            <v-col><h3>{{vendeur}}</h3></v-col>
                        </v-row>
                    </v-card-text>
                </v-sheet>
                <v-sheet :elevation="10"  :width="500" style="margin-top: 0.5em;">
                    <v-toolbar color="primary" height="30"><v-toolbar-title>Client</v-toolbar-title></v-toolbar>
                    <v-card-text>
                        <v-row>
                            <v-col><h3> Nom:</h3></v-col>
                            <v-col><h3>{{store.state.clients[0].lastname}}</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Prénom</h3></v-col>
                            <v-col><h3>{{store.state.clients[0].firstname}}</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Téléphone</h3></v-col>
                            <v-col><h3>{{store.state.clients[0].telephone}}</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>E-mail</h3></v-col>
                            <v-col><h3>{{store.state.clients[0].email}}</h3></v-col>
                        </v-row>
                    </v-card-text>
                </v-sheet>
            </v-col>
            <v-col cols="12" md="6">
                <v-sheet :elevation="10"  :width="200">
                    <v-card-text>
                        A
                    </v-card-text>
                </v-sheet>
                
            </v-col>
        </v-row>
        <v-row>
            <v-sheet :elevation="10"  :width="700" style="margin-top: 0.5em;">
                    <v-toolbar color="primary" height="30"><v-toolbar-title>Article</v-toolbar-title></v-toolbar>
                    <v-card-text>
                        <v-row>
                            <v-col><h3> Marque/Modèle:</h3></v-col>
                            <v-col><h3>Marque/Modèle</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Acessoires</h3></v-col>
                            <v-col><h3>acessoires</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Prix initiale</h3></v-col>
                            <v-col><h3>Prix initiale</h3></v-col>
                        </v-row>
                        <v-row>
                            <v-col><h3>Remarques</h3></v-col>
                            <v-col><h3>Remarques</h3></v-col>
                        </v-row>
                    </v-card-text>
                </v-sheet>
        </v-row>
        <v-row>
            <v-sheet :elevation="10"  :width="700" style="margin-top: 0.5em;">
                <v-card >
                    <p style="margin: 0.5em;"> Je soussigné(e) {{store.state.clients[0].firstname}} {{store.state.clients[0].lastname}} certifie transférer mon article dans l'état déclarer et accepte les Conditions Générales d'Utilisation liées au service de seconde main d'Edisac disponibles sur le site edisac.com.</p>
                    <p style="margin: 0.5em;">J'atteste également céder la propriété de mon article à Edisac pour expertise et mise en vente, sous réserve d'une expertise favorable.</p>
                    <h6 style="margin: 0.5em;color:red">Signature:</h6>

                    <v-card   >
                    <img :src="store.state.signature.link" class="fit-picture"></img>
                    </v-card>
                </v-card>

            </v-sheet>
        </v-row>
        <v-row>
            <v-sheet>
                <v-toolbar color="primary" height="30"><v-toolbar-title>Photos</v-toolbar-title></v-toolbar>
                <v-card v-if="store.state.photoLinks.exist" >
                        <img  v-for=" el in store.state.photoLinks.link" :src="el"></img>
                </v-card>
            </v-sheet>
        </v-row>
    </v-car>    
</template>
<script setup>
import store from '../store'
const props=defineProps({
    vendeur:String,
    magasin:String
}
    
)
</script>