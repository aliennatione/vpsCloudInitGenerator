# 🚀 VPS Cloud-Init Generator — DevOps Stack Self-Hosted

Questo progetto fornisce una **documentazione web statica** che ti guida nella **configurazione automatica di un VPS Debian 13** con stack Docker e Traefik reverse proxy. Genera un file `user-data.yaml` personalizzato, compatibile con `cloud-init`, che automatizza il deployment delle seguenti applicazioni al boot del tuo VPS:

-   **Coolify**: Piattaforma di hosting self-hosted alternativa a Heroku/Netlify.
-   **SemaphoreUI**: Interfaccia utente per Ansible.
-   **Freqtrade**: Bot di trading crittografico open-source.
-   **n8n**: Strumento di automazione workflow (alternative a Zapier).
-   **FOSSBilling**: Software di fatturazione e gestione clienti.
-   **(Opzionale) Keycloak**: Soluzione di Identity and Access Management.
-   **Codium-Server** (VSCode in browser): IDE basato su browser.

Il tutto viene orchestrato tramite **Docker Compose** e installato automaticamente al boot del VPS tramite **cloud-init**, semplificando notevolmente il setup del tuo ambiente DevOps self-hosted.

---

## 📦 Prerequisiti

1.  Un dominio [DuckDNS](https://www.duckdns.org/) già creato, es. `miodominio.duckdns.org`.
2.  Un token DuckDNS configurato per aggiornare l'IP verso il tuo VPS.
3.  VPS Debian 13 (Hetzner o simile) compatibile con cloud-init.
4.  Un'email valida per [Let's Encrypt](https://letsencrypt.org/).
5.  Una chiave pubblica SSH (es. `ssh-rsa AAAA...`) da inserire nel form per l'accesso al VPS.

---

## 🚀 Come usare

Per utilizzare il generatore, si consiglia di pubblicare la documentazione statica tramite GitHub Pages per un accesso più semplice e sicuro.

### Opzione 1: Utilizzo tramite GitHub Pages (Consigliato)

1.  **Clona il repository:**

    ```bash
    git clone https://github.com/tuoutente/vps-cloudinit-generator.git
    cd vps-cloudinit-generator
    ```

2.  **Commit e push** il repository sul tuo account GitHub.

3.  **Abilita GitHub Pages:**
    *   Vai alle impostazioni del tuo repository su GitHub.
    *   Nella sezione "Pages", seleziona il branch `main` e la cartella `/docs` come sorgente.
    *   Salva le modifiche e attendi che GitHub Pages si attivi (potrebbe richiedere qualche minuto).

4.  **Accedi al generatore:** Apri la URL pubblicata da GitHub Pages (es. `https://tuoutente.github.io/vps-cloudinit-generator/`).

5.  **Configura il tuo VPS:**
    *   Nella pagina web, vai su **"Configura il tuo VPS"**.
    *   Compila il form con i tuoi dati (dominio DuckDNS, email Let's Encrypt, hostnames per i servizi, volumi, credenziali Keycloak e VPS, **e la tua chiave pubblica SSH**).
    *   Clicca su **"Salva configurazione"**.

6.  **Genera il file cloud-init:**
    *   Vai su **"Genera cloud-init"**.
    *   Clicca su **"Genera user-data.yaml"**. Il contenuto verrà visualizzato e il file verrà scaricato automaticamente.

7.  **Provisioning del VPS:**
    *   Durante il provisioning del tuo VPS (es. su Hetzner, Contabo), cerca l'opzione "User data" o "Cloud-init".
    *   Incolla il contenuto del file `user-data.yaml` scaricato in questo campo.
    *   Avvia la creazione del VPS.

### Opzione 2: Utilizzo locale

Se preferisci non usare GitHub Pages:

1.  **Clona il repository:**

    ```bash
    git clone https://github.com/tuoutente/vps-cloudinit-generator.git
    cd vps-cloudinit-generator
    ```

2.  **Apri `docs/index.html`** localmente nel tuo browser (doppio click o tramite un server statico locale).

3.  Segui i passaggi 5, 6 e 7 dell'opzione 1.

---

## 📁 Struttura del Repository

```
/
├── README.md
├── docs/
│   ├── index.html          # Pagina iniziale del generatore web
│   ├── config-form.html    # Form per la configurazione dei parametri
│   ├── generate.html       # Pagina per la generazione e il download del cloud-init
│   ├── css/
│   │   └── style.css       # Fogli di stile per l'interfaccia web
│   └── js/
│       ├── form.js         # Logica per il salvataggio della configurazione nel localStorage
│       └── generate.js     # Logica per la generazione del cloud-init dal template
├── templates/
│   ├── cloudinit.tpl.yaml  # Template principale per il file cloud-init
│   └── docker-stack.tpl.yml # Template per lo stack Docker Compose, incluso in cloudinit.tpl.yaml
```

---

## 🧱 Struttura dei volumi

Le seguenti directory verranno create sul tuo VPS sotto `/srv/volumes/` per persistere i dati dei servizi:

| Servizio        | Volume locale              | Montaggio container |
| :-------------- | :------------------------- | :------------------ |
| Coolify         | `/srv/volumes/coolify`     | `/data`             |
| SemaphoreUI     | `/srv/volumes/semaphoreui` | `/data`             |
| Freqtrade       | `/srv/volumes/freqtrade`   | `/data`             |
| n8n             | `/srv/volumes/n8n`         | `/data`             |
| FOSSBilling     | `/srv/volumes/fossbilling` | `/data`             |
| Shared (comune) | `/srv/volumes/shared`      | `/shared`           |
| Keycloak (opz.) | `/srv/volumes/keycloak`    | `/data`             |

---

## ⚙️ Accesso ai servizi

Una volta completato il provisioning del VPS e l'installazione, potrai accedere ai servizi tramite i seguenti URL (sostituisci `miodominio.duckdns.org` con il tuo dominio configurato):

| Servizio             | URL esempio                                                                              |
| :------------------- | :--------------------------------------------------------------------------------------- |
| Coolify              | [https://coolify.miodominio.duckdns.org](https://coolify.miodominio.duckdns.org)         |
| SemaphoreUI          | [https://semaphore.miodominio.duckdns.org](https://semaphore.miodominio.duckdns.org)     |
| Freqtrade            | [https://freqtrade.miodominio.duckdns.org](https://freqtrade.miodominio.duckdns.org)     |
| n8n                  | [https://n8n.miodominio.duckdns.org](https://n8n.miodominio.duckdns.org)                 |
| FOSSBilling          | [https://fossbilling.miodominio.duckdns.org](https://fossbilling.miodominio.duckdns.org) |
| Codium-Server        | [https://code.miodominio.duckdns.org](https://code.miodominio.duckdns.org)               |
| Keycloak (opzionale) | [https://auth.miodominio.duckdns.org](https://auth.miodominio.duckdns.org)               |

---

## 🧩 Personalizzazioni

Dopo il deploy, puoi personalizzare i servizi modificando i file all'interno dei volumi creati:

*   **Freqtrade**: modifica la strategia in `/srv/volumes/freqtrade/strategies/`.
*   **n8n**: personalizza i workflow in `/srv/volumes/n8n/.n8n/`.
*   **Codium-Server**: aggiungi estensioni e temi montando i volumi appropriati nel container.
*   **Traefik**: puoi nascondere la dashboard di Traefik modificando il parametro `--api.dashboard=true` in `--api.insecure=false` nel `docker-stack.yml` generato, prima del deploy.
*   **Certificati SSL**: per ambienti di produzione, potresti voler usare un certificato wildcard `*.miodominio.duckdns.org` invece di certificati separati per ogni sottodominio.

---

## 🛠️ Troubleshooting

| Errore                   | Possibile causa                     | Soluzione                                    |
| :----------------------- | :---------------------------------- | :------------------------------------------- |
| Certificato non emesso   | DNS non risolve o email errata      | Verifica la configurazione DuckDNS e i log di Let’s Encrypt (`/var/log/syslog` o log Docker di Traefik). |
| Traefik non routea       | Label errate o rete docker mancante | Ricontrolla le `labels` nel `docker-stack.yml` e la presenza della rete `traefik-net`. |
| Keycloak non accessibile | Servizio non incluso o DB non parte | Verifica che Keycloak sia stato abilitato e che le variabili ambiente per il DB (se usato) siano corrette. |
| Permessi volumi          | UID/GID diversi                     | Esegui `chown -R 1000:1000 /srv/volumes/...` per sistemare i permessi dei volumi. |
| Cloud-init non parte     | YAML invalido                       | Valida il file `user-data.yaml` con `yamllint` o un validatore online prima del provisioning. |

---

## 🔒 Sicurezza & Hardening

Il `cloud-init` include configurazioni di sicurezza di base:

*   Aggiornamento pacchetti automatico.
*   Disabilitazione dell'accesso root via SSH.
*   Firewall UFW aperto solo sulle porte 22 (SSH), 80 (HTTP) e 443 (HTTPS).
*   Obbligo di autenticazione tramite chiavi SSH (assicurati di inserire la tua chiave pubblica).
*   Log di cloud-init disponibili in `/var/log/cloud-init.log`.

---

## 🧰 Backup

È fondamentale effettuare regolarmente il backup dei dati. Si consiglia di eseguire il backup dei volumi Docker persistenti, che si trovano in `/srv/volumes/*`, e della configurazione dello stack Docker, `/srv/docker-stack.yml`.

---

## 🏗️ Futuri sviluppi

*   Aggiungere il monitoring del sistema e dei servizi (Prometheus + Grafana).
*   Supporto per deploy multi-node con Docker Swarm o Nomad.
*   Implementazione di un sistema di aggiornamento automatico per i container (es. Watchtower).