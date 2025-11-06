<template>
  <div>
    
    <button @click="generatePDF">Générer PDF</button>
    <div ref="pdfContent" class="pdf-container" >
      <!-- Contenu de la facture -->
      <div class="invoice" >
        <table>
          <tbody>
            <tr>
              <td rowspan="6" width="700" style="text-align: left;">
                <!-- <img :src="dataURL" alt=""> -->
              </td>
              <td width="200" style="text-align: right;"><h6>FACTURE CLIENT</h6></td>
            </tr>
            <tr>
              <td width="200" style="text-align: left;">Souche:</td>
            </tr>
            <tr>
              <td width="200" style="text-align: left;">Numéro:</td>
            </tr>
            <tr>
              <td width="200" style="text-align: left;">Page:</td>
            </tr>
            <tr>
              <td width="200" style="text-align: left;">Date de saisie:</td>
            </tr>
            <tr>
              <td width="200" style="text-align: left;">Code client:</td>
            </tr>
          </tbody>
        </table>
        <!-- Société -->
        <div class="company">
          <h3>AD INTERNATIONAL SAS</h3>
          <div>Parc d'activité de la Verte Rue</div>
          <div>52 Allée des Prêtes</div>
          <div>59270 BAILLEUL</div>
          <div>FRANCE</div>
          <div>Tel: +33.3.28.42.56.94</div>
          <div>adv@adinternational.fr</div>
        </div>

        <!-- Informations bancaires -->
        <div class="bank-info">
          <div><strong>IBAN:</strong> FR76 3000 4005 5700 0100 0388 977</div>
          <div><strong>BIC:</strong> BNP-AFRPPNFE</div>
          <div><strong>TVA:</strong> FR14 419 393 916</div>
          <div><strong>SBET:</strong> 419 393 916 0026</div>
          <div><strong>REC:</strong> fascination 419 393 916 n° gestion 98 B 80</div>
          <div>SAS au capital de 125 000 euros</div>
        </div>

        <hr>

        <!-- Adresse de livraison -->
        <div class="delivery-address" style="border">
          <table>
            <tbody>
              <tr>
                <td width="200" ><strong>ADRESSE DE LIVRAISON</strong></td>
                <td width="400"></td>
                <td width="200" ><strong>ADRESSE DE FACTURATION</strong></td>
              </tr>
              <tr>
                <td width="200" >DEDEL</td>
                <td width="400"></td>
                <td width="200" >DEDEL</td>
              </tr>
              <tr>
                <td width="200" >61 Rue Saint Jean Du Perot</td>
                <td width="400"></td>
                <td width="200">61 Rue Saint Jean Du Perot</td>
              </tr>
              <tr>
                <td width="200" ></td>
                <td width="400"></td>
                <td width="200" ></td>
              </tr>
              <tr>
                <td width="200" >17000 LA ROCHELLE</td>
                <td width="400"></td>
                <td width="200" >17000 LA ROCHELLE</td>
              </tr>
              <tr>
                <td width="200" >FRANCE</td>
                <td width="400"></td>
                <td width="200" >FRANCE</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- Informations commerciales -->
        <div class="commercial-info">
          <div><strong>REPRÉSENTATION:</strong> COMMERCIAL</div>
          <div><strong>Règlement:</strong> VIREMENT 451 NET</div>
          <div><strong>Monnaie:</strong> Euros</div>
          <div><strong>Stock:</strong> DEPO</div>
        </div>

        <!-- Tableau des articles -->
        <table class="items-table">
          <thead>
            <tr>
              <th>THÈME</th>
              <th>CODE ARTICLE</th>
              <th>couleur</th>
              <th>taille</th>
              <th>designation</th>
              <th>CODE EAN</th>
              <th>COMPOSITION</th>
              <th>QTE</th>
              <th>PLU BRUT HT</th>
              <th>REMISE</th>
              <th>MONTANT NET HT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ETRIER</td>
              <td>BABYATOUTPRIR9-ELU0129M</td>
              <td>chocolat</td>
              <td>-</td>
              <td>Sac porté épaule</td>
              <td>3663779407424</td>
              <td>Cuir de vachette</td>
              <td>1</td>
              <td>0,00</td>
              <td>0,00%</td>
              <td>0,00</td>
            </tr>
            <tr>
              <td>ETRIER</td>
              <td>BABYATOUTPRIR9-ELU0129M</td>
              <td>noir</td>
              <td>-</td>
              <td>Sac porté épaule</td>
              <td>3663779407417</td>
              <td>Cuir de vachette</td>
              <td>1</td>
              <td>0,00</td>
              <td>0,00%</td>
              <td>0,00</td>
            </tr>
          </tbody>
        </table>

        <!-- Totaux -->
        <div class="totals">
          <div class="total-row">
            <span>TOTAL HT</span>
            <span>0,00 €</span>
          </div>
          <div class="total-row">
            <span>REMISE 0%</span>
            <span>0,00 €</span>
          </div>
          <div class="total-row">
            <span>FRAIS DE PORT</span>
            <span>0,00 €</span>
          </div>
          <div class="total-row">
            <span>TOTAL H.T</span>
            <span>0,00 €</span>
          </div>
          <div class="total-row">
            <span>TVA</span>
            <span>0,00 €</span>
          </div>
          <div class="total-row total-ttc">
            <span>TOTAL TTC</span>
            <span>0,00 €</span>
          </div>
        </div>
        <!-- Conditions -->
        <div class="conditions">
          <div><strong>Excompte 2% pour règlement sous 10 jours date de facture</strong></div>
          <div>Pénalités de retard : trois fois le taux d'intérêt légal.</div>
          <div>Indemnité forfaitaire pour frais de recouvrement si paiement effectué après la date d'échéance : 40 euros</div>
          <div>Conditions générales de vente applicables en dernière page</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
export default {
  name: 'InvoiceGenerator',
  setup() {
    const pdfContent = ref(null);

    const generatePDF = async () => {
      if (!pdfContent.value) return;

      const canvas = await html2canvas(pdfContent.value, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('facture-client.pdf');
    };

    return {
      pdfContent,
      generatePDF
    };
  }
};



</script>

<style scoped>
.pdf-container {
  width: 210mm;
  min-height: 297mm;
  padding: 20mm;
  margin: 0 auto;
  background: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  font-family: Arial, sans-serif;
  font-size: 12px;
  line-height: 1.4;
}

.invoice {
  width: 100%;
}

.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 18px;
  margin-bottom: 10px;
}

.invoice-info {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.company, .bank-info, .delivery-address, .commercial-info {
  margin-bottom: 15px;
}

.company h3, .delivery-address h3 {
  font-size: 14px;
  margin-bottom: 5px;
}

.client-address h4 {
  margin-bottom: 5px;
}

.items-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 10px;
}

.items-table th,
.items-table td {
  border: 1px solid #ddd;
  padding: 4px;
  text-align: left;
}

.items-table th {
  background-color: #f5f5f5;
  font-weight: bold;
}

.delivery-info {
  background-color: #f0f0f0;
  font-weight: bold;
  text-align: center;
}

.totals {
  margin: 20px 0;
  width: 300px;
  margin-left: auto;
}

.total-row {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
  border-bottom: 1px solid #ddd;
}

.total-ttc {
  font-weight: bold;
  border-top: 2px solid #000;
  border-bottom: none;
}

.client-footer {
  margin: 20px 0;
}

.conditions {
  margin-top: 30px;
  font-size: 11px;
}

hr {
  border: none;
  border-top: 1px solid #000;
  margin: 15px 0;
}

@media print {
  .pdf-container {
    box-shadow: none;
    margin: 0;
    padding: 0;
  }
}
</style>