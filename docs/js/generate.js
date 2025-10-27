async function generateCloudInit() {
  const cfg = JSON.parse(localStorage.getItem("vpsConfig") || "{}");
  const tpl = await fetch("../templates/cloudinit.tpl.yaml").then(r => r.text());

  const result = tpl
    .replace(/{{DOMAIN}}/g, cfg.domain)
    .replace(/{{EMAIL}}/g, cfg.email)
    .replace(/{{VOLUME_SHARED}}/g, cfg.volume_shared)
    .replace(/{{KEYCLOAK_ENABLED}}/g, cfg.keycloak_enabled ? "true" : "false")
    .replace(/{{KEYCLOAK_ADMIN}}/g, cfg.keycloak_admin)
    .replace(/{{KEYCLOAK_PASS}}/g, cfg.keycloak_pass)
    .replace(/{{SUDO_USER}}/g, cfg.sudo_user)
    .replace(/{{SUDO_PASS}}/g, cfg.sudo_pass);

  document.getElementById("output").textContent = result;

  const blob = new Blob([result], {type: "text/yaml"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "user-data.yaml";
  a.click();
}