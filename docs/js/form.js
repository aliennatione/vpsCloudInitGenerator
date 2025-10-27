function saveForm() {
  const data = Object.fromEntries(new FormData(document.getElementById("configForm")));
  localStorage.setItem("vpsConfig", JSON.stringify(data));
  alert("Configurazione salvata! Ora puoi andare su 'Genera cloud-init'.");
}