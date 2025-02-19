import NotFound from "./NotFound.vue";
import Produits from "./Produits.vue";

export const routes=[
    {path:'/' , componennt : Produits},
    {path:'/:catchAll(.*)' , componennt : NotFound}

]
