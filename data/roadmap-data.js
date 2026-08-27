// Edit this array to update the roadmap. Order matters — it's the route.
// status: "done" | "active" | "pending"
const ROADMAP_HOPS = [
  {
    id: "linux",
    title: "Linux Fundamentals + RHCSA prep",
    status: "active",
    note: "Fedora sebagai daily driver, Rocky Linux di Proxmox VM buat simulasi RHCSA.",
    items: [
      "Filesystem, permissions, systemd",
      "Shell scripting dasar",
      "Simulasi ujian RHCSA di Rocky Linux VM"
    ]
  },
  {
    id: "python",
    title: "Python Automation",
    status: "pending",
    note: "Scripting buat automasi network & infra — bukan sekadar syntax.",
    items: [
      "Scripting dasar: file I/O, requests, argparse",
      "Automasi task MikroTik via API/SSH",
      "Studi kasus nyata dari kerjaan sehari-hari"
    ]
  },
  {
    id: "git",
    title: "Git & CI/CD",
    status: "pending",
    note: "Version control jadi kebiasaan, bukan cuma buat push repo journal ini.",
    items: [
      "Branching & commit workflow yang rapi",
      "GitHub Actions dasar (kayak yang lagi dipake buat site ini)",
      "Pipeline sederhana: lint → test → deploy"
    ]
  },
  {
    id: "docker",
    title: "Docker",
    status: "pending",
    note: "Container buat isolasi service — FreeRADIUS, Unbound, monitoring stack.",
    items: [
      "Image, container, volume, network",
      "Docker Compose buat multi-service homelab",
      "Containerize salah satu service homelab yang ada"
    ]
  },
  {
    id: "ansible",
    title: "Ansible",
    status: "pending",
    note: "Automasi konfigurasi — natural extension dari kerjaan MikroTik manual.",
    items: [
      "Playbook dasar & inventory",
      "Automasi provisioning VM Proxmox",
      "Idempotency mindset"
    ]
  },
  {
    id: "monitoring",
    title: "Monitoring (Prometheus/Grafana)",
    status: "pending",
    note: "Sudah mulai dipakai di infra kampus — perdalam dashboard & alerting.",
    items: [
      "Exporter & scraping target",
      "Dashboard Grafana yang actionable",
      "Alerting rules"
    ]
  },
  {
    id: "cloud",
    title: "Cloud Engineering (AWS-focused)",
    status: "pending",
    note: "Prioritas 6-12 bulan ke depan — fondasi sebelum lanjut ke DevOps/SRE penuh.",
    items: [
      "Core services: EC2, VPC, IAM, S3",
      "Networking di cloud vs on-prem (bandingin sama pengalaman MikroTik)",
      "Sertifikasi entry-level AWS"
    ]
  },
  {
    id: "terraform",
    title: "Terraform",
    status: "pending",
    note: "Infrastructure as Code — mulai setelah fondasi cloud kepasang.",
    items: [
      "State management",
      "Modules & reusable infra",
      "Provision environment homelab via IaC"
    ]
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    status: "pending",
    note: "Titik akhir jangka menengah — orkestrasi container di skala.",
    items: [
      "Core objects: pod, deployment, service",
      "Networking & storage di K8s",
      "Deploy stack homelab ke cluster kecil"
    ]
  },
  {
    id: "destination",
    title: "Cloud / DevOps Engineer",
    status: "pending",
    note: "Destination — dengan cybersecurity sebagai aspirasi jangka panjang setelahnya.",
    items: []
  }
];
