<script setup lang="ts">
import { useSettingsStore } from "@/stores/settings";
import Button from "@/components/ui/button/Button.vue";
import { getProductIdentifierFromUrl } from "@/utilities/product/location";
import { RefreshCw } from "lucide-vue-next";
import { parseProductDetails } from "@/utilities/product/parsing";

const settings = useSettingsStore();

const currentProductIdentifier = getProductIdentifierFromUrl(
  new URL(window.location.href),
);

const isLoading = ref(false);

// Computed: the store can load its data after the button appears.
const product = computed(() =>
  settings.getProduct(currentProductIdentifier || ""),
);

async function updateProductDetails() {
  if (!currentProductIdentifier) return;

  isLoading.value = true;

  try {
    settings.updateProductDetail(
      currentProductIdentifier,
      await parseProductDetails(),
    );
  } catch (error) {
    console.error("Error reading the ad details:", error);
    alert("Impossible de lire les détails de cette annonce.");
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50">
    <Button
      v-if="product"
      variant="outline"
      :disabled="isLoading"
      @click="updateProductDetails"
    >
      <RefreshCw
        :class="['w-4', 'h-4', 'mr-2', isLoading ? 'animate-spin' : '']"
      />
      {{
        product.detail
          ? "Mettre à jour les détails de ce produit"
          : "Récupérer les détails de ce produit"
      }}
    </Button>
  </div>
</template>
