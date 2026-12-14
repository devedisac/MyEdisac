import axios from 'axios'
import store from '@/store'

// Backend (même adresse que ButtonTransfert.vue ; à adapter si besoin)
export const API_TRANSFERT = 'https://my.edisac.com/api/transfert'

// Transforme les données émises par Transfert.vue (@validate) dans le format attendu par le backend
// (même structure que ButtonTransfert.vue). `article` : l'article transféré (toutes ses informations).
export function construireBon(data, article) {
  return {
    // Identifiant unique du bon : renvoyé tel quel en cas de nouvel essai, Cegid ne crée pas de doublon
    operationUid: nouvelIdOperation(),
    originStore: data.etablissementOrigine,
    recipientStore: data.etablissementDestinataire,
    creator: data.createur,
    date: new Date().toISOString(),
    lines: data.lignes.map(l => ({
      description: l.designation,
      reference: l.reference,
      color: l.couleur,
      size: l.taille,
      barcode: l.codeBarre,
      unitPriceInclTax: l.prixTTC,
      quantity: l.qte,
      originStock: article?.stock?.[data.etablissementOrigine] ?? null,
      lineTotal: l.totalLigne,
      // Toutes les informations de l'article (copie simple, sans proxy Vue)
      article: article ? JSON.parse(JSON.stringify(article)) : null
    })),
    totalQuantity: data.lignes.reduce((t, l) => t + (Number(l.qte) || 0), 0),
    totalInclTax: Math.round(data.lignes.reduce((t, l) => t + (Number(l.totalLigne) || 0), 0) * 100) / 100
  }
}

// Envoie le bon, télécharge le PDF renvoyé par le serveur et retourne { numero }.
// En cas d'erreur : lève une Error avec statut, numero (s'il est connu) et message du serveur.
export async function envoyerBonTransfert(bon) {
  try {
    const res = await axios.post(API_TRANSFERT, { ...bon, mode: 'soap' }, {
      headers: { Authorization: `Bearer ${store.state.user?.token}` },
      responseType: 'blob'
    })
    const numero = res.headers?.['x-transfert-numero'] || ''
    telechargerPdf(res, numero)
    return { numero }
  } catch (error) {
    const reponse = await lireErreur(error)
    const e = new Error(reponse.message || "Le transfert n'a pas été envoyé")
    e.statut = error.response?.status
    e.numero = reponse.numero || ''
    e.created = reponse.created === true   // true : le transfert existe déjà, ne pas le renvoyer
    throw e
  }
}

// Identifiant d'opération Cegid (UUID)
export function nouvelIdOperation() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

// Nom proposé par le serveur (Content-Disposition), sinon nom construit avec le numéro du transfert
function nomFichier(res, numero) {
  const entete = res.headers?.['content-disposition'] || ''
  const m = /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(entete)
  const nom = m && decodeURIComponent(m[1] || m[2])
  return nom || `Transfert_${numero || new Date().toISOString().slice(0, 10)}.pdf`
}

// Téléchargement direct (sans affichage) : lien temporaire cliqué par programme
function telechargerPdf(res, numero) {
  const url = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
  const lien = document.createElement('a')
  lien.href = url
  lien.download = nomFichier(res, numero)
  document.body.appendChild(lien)
  lien.click()
  lien.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

// Avec responseType 'blob', le corps d'une erreur est aussi un blob : on le relit en JSON
async function lireErreur(error) {
  const data = error.response?.data
  if (data instanceof Blob) {
    try {
      return JSON.parse(await data.text())
    } catch {
      /* corps non JSON : message par défaut */
    }
  }
  return { message: error.message }
}
