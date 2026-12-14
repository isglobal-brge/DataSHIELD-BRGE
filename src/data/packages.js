// DataSHIELD packages built and maintained by the Bioinformatics Research Group
// in Epidemiology (BRGE) at ISGlobal. Source: github.com/isglobal-brge
//
// Each family groups the server-side package with its client-side companion
// (and any helper / infrastructure repos). roles: server | client | helper | infra

const ORG = 'https://github.com/isglobal-brge'

export const families = [
  {
    id: 'omics',
    title: 'Omics',
    tagline: 'Federated omic data analysis',
    description:
      'Server and client functions to perform omic data analyses (genomics, transcriptomics and more) over private data held behind DataSHIELD, without the raw data ever leaving the data centre.',
    paper: {
      authors: 'Escribà-Montagut et al.',
      venue: 'PLOS Computational Biology, 2024',
      title:
        'Federated privacy-protected meta- and mega-omics data analysis in multi-center studies with a fully open-source analytic platform',
      url: 'https://doi.org/10.1371/journal.pcbi.1012626',
    },
    repos: [
      { name: 'dsOmics', role: 'server', desc: 'Server-side omic analysis functions.' },
      { name: 'dsOmicsClient', role: 'client', desc: 'Analyst-facing client API for omics.' },
    ],
  },
  {
    id: 'exposome',
    title: 'Exposome',
    tagline: 'Environmental exposure analysis',
    description:
      'Privacy-preserving analysis of the exposome — the totality of environmental exposures across the life course — using the DataSHIELD federated model.',
    repos: [
      { name: 'dsExposome', role: 'server', desc: 'Server-side exposome analysis functions.' },
      { name: 'dsExposomeClient', role: 'client', desc: 'Client functions for exposome analyses.' },
    ],
  },
  {
    id: 'resources',
    title: 'Resources',
    tagline: 'Data from different resources',
    description:
      'Resources point DataSHIELD to data held outside its tables — files, databases, cloud storage or computing services — which the server reads on demand, so big and complex data can be analysed where they live.',
    paper: {
      authors: 'Marcon et al.',
      venue: 'PLOS Computational Biology, 2021',
      title:
        'Orchestrating privacy-protected big data analyses of data from different resources with R and DataSHIELD',
      url: 'https://doi.org/10.1371/journal.pcbi.1008880',
    },
    book: {
      label: 'Online book',
      note: 'Bookdown',
      title:
        'Orchestrating privacy-protected big data analyses of data from different resources with R and DataSHIELD',
      url: 'https://isglobal-brge.github.io/resource_bookdown/',
    },
    repos: [
      { name: 'oracle.resourcer', role: 'helper', desc: 'Resource extension for Oracle databases.' },
    ],
  },
  {
    id: 'omop',
    title: 'OMOP CDM',
    tagline: 'OMOP Common Data Model integration',
    logo: { src: 'logos/dsomop.png' },
    description:
      'Fetch and transform data from OMOP CDM databases into analysis-ready tables inside DataSHIELD, fully compliant with its disclosure-control security model.',
    paper: {
      authors: 'Sarrat-González et al.',
      venue: 'Bioinformatics, 2025',
      title:
        'dsOMOP: bridging OMOP CDM and DataSHIELD for secure federated analysis of standardized clinical data',
      url: 'https://doi.org/10.1093/bioinformatics/btaf286',
    },
    repos: [
      { name: 'dsOMOP', role: 'server', desc: 'Retrieve & reshape OMOP CDM data server-side.' },
      { name: 'dsOMOPClient', role: 'client', desc: 'Client API to query OMOP CDM catalogs.' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    tagline: 'Federated ML model fitting',
    description:
      'Server and client functions for machine-learning data analyses across federated DataSHIELD nodes.',
    repos: [
      { name: 'dsML', role: 'server', desc: 'Server-side machine learning functions.' },
      { name: 'dsMLClient', role: 'client', desc: 'Analyst-facing ML client API.' },
    ],
  },
  {
    id: 'flower',
    title: 'Federated Learning',
    tagline: 'Flower-powered federated learning',
    logo: { src: 'logos/flower.png', light: true },
    description:
      'A controlled federated-learning surface that lets approved Opal/Rock nodes run authorised Flower templates over staged columns, feature tables or image manifests — never an unrestricted remote executor.',
    repos: [
      { name: 'dsFlower', role: 'server', desc: 'Server-side federated learning runtime.' },
      { name: 'dsFlowerClient', role: 'client', desc: 'Client to launch federated training runs.' },
    ],
  },
  {
    id: 'imaging',
    title: 'Clinical Imaging',
    tagline: 'Imaging manifests & workflows',
    description:
      'Manages imaging dataset manifests, storage backends, content hashes, derived-asset catalogs and dsHPC-backed image analysis workflows for clinical imaging inside DataSHIELD.',
    repos: [
      { name: 'dsImaging', role: 'server', desc: 'Server-side clinical imaging package.' },
      { name: 'dsImagingClient', role: 'client', desc: 'Client API for imaging workflows.' },
      { name: 'dsimaging-admin', role: 'infra', desc: 'DataSHIELD Vault API client (admin).' },
      { name: 'dsimaging-store', role: 'infra', desc: 'DataSHIELD Vault storage instance.' },
    ],
  },
  {
    id: 'radiomics',
    title: 'Radiomics',
    tagline: 'Radiomic feature extraction',
    description:
      'Radiomics feature extraction and segmentation: registers allowlisted runners with dsHPC, consumes image assets from dsImaging, and publishes derived masks and feature tables.',
    repos: [
      { name: 'dsRadiomics', role: 'server', desc: 'Server-side radiomics extraction.' },
      { name: 'dsRadiomicsClient', role: 'client', desc: 'Client API for radiomics jobs.' },
    ],
  },
  {
    id: 'hpc',
    title: 'High-Performance Computing',
    tagline: 'Durable jobs for DataSHIELD servers',
    description:
      'The durable job runtime for DataSHIELD server packages: submit allowlisted work, keep state outside the interactive session, throttle heavy jobs, collect outputs and publish artifacts — with optional delegation to HPC backends.',
    repos: [
      { name: 'dsHPC', role: 'server', desc: 'Server-side job scheduling & worker runtime.' },
      { name: 'dsHPCClient', role: 'client', desc: 'Client API for HPC job submission.' },
    ],
  },
  {
    id: 'vert',
    title: 'Vertical Partitioning',
    tagline: 'Vertically partitioned federation',
    description:
      'Privacy-preserving analysis on vertically partitioned federated data: each server holds different columns for the same aligned records, and no server receives another server’s raw features. Backed by a Go MPC runtime.',
    repos: [
      { name: 'dsVert', role: 'server', desc: 'Server-side vertical-partitioning + MPC runtime.' },
      { name: 'dsVertClient', role: 'client', desc: 'Client API for vertical federation.' },
    ],
  },
  {
    id: 'dates',
    title: 'Dates',
    tagline: 'Privacy-preserving date handling',
    description:
      'DataSHIELD server and client utilities for working with dates and date-time variables under disclosure control.',
    repos: [
      { name: 'dsDates', role: 'server', desc: 'Server-side date handling functions.' },
      { name: 'dsDatesClient', role: 'client', desc: 'Client API for date operations.' },
    ],
  },
]

export const repoUrl = (name) => `${ORG}/${name}`

export const orgUrl = ORG

