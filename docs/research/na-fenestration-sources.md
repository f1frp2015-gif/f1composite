# North American fenestration calculators: sources (checked 2026-12-07)

Sources behind the "United States & Canada" method of `/technology/frp-u-value-calculator` and the new
`/tools/nafs-performance-grade-calculator`. Code in `lib/fenestration/`, tests in `scripts/na-fenestration.test.mjs`.

## Rating method (U-factor, SHGC, VT)

- ANSI/NFRC 100-2026[E0A1]: model sizes (Table 4-3), boundary conditions (§4.3.1: 21 °C indoors, −18 °C outdoors,
  5.5 m/s, no sun), 63.5 mm edge-of-glass band, area weighting (Eq. 5-1), gas-fill caps (§4.5.2: 90 % single probe,
  95 % two probes with sensor, 97 % evacuated chamber), default spacer classes (Table 5-10).
  https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/2026technicaldocs/ansi_nfrc_100-2026_e0a1.pdf
- NFRC Technical Bulletin 2026-15 (E0A1 removes the CMA section):
  https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/2026techbulletins/Technical_Bulletin_2026-15--.pdf
- NFRC Technical Bulletin 2026-13 (CMA and CMAST retired 29 May 2026; commercial products move to the Trendline
  Approach, NFRC 715): https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/2026techbulletins/technical_bulletin_2026-13--.pdf
- ANSI/NFRC 200-2026[E0A0]: frame SHGC = α·U_f / ((A_surf/A_f)·h_out), α 0.3, h_out 20.6 W/(m²·K); edge SHGC and VT
  equal the center values; frame VT 0.
  https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/2026technicaldocs/ANSI_NFRC_200-2026_E0A0.pdf
- NFRC Simulation Manual (January 2026): https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/NFRCSim7-Jan2026.pdf
- NFRC 705 (product-specific spacer keff): https://cdn.ymaws.com/nfrccommunity.org/resource/resmgr/2024_program_documents/nfrc_705-2024_e0a0_redline.pdf
- LBNL WINDOW technical documentation (ISO 15099 glazing model, h_c,out = 4 + 4V, indoor natural convection):
  https://windows.lbl.gov/sites/default/files/software/WINDOW/WINDOW%20Technical%20Documentation.pdf
- LBNL release history (WINDOW / THERM 7.8.80 is the current production release; 8.1 is a beta):
  https://windows.lbl.gov/window-release-history
- NFRC approval of WINDOW / THERM 7.8.71: https://www.windowanddoor.com/news/nfrc-approves-lbnl-window-7871-therm-7871-versions-use
- ASHRAE Handbook—Fundamentals 2025 and 2021, Chapter 15 (Table 1 representative frame U-factors, Table 4 center
  and edge U-factors): https://handbook.ashrae.org/Handbooks/F25/SI/F25_Ch15/F25_Ch15_si.aspx ,
  https://handbook.ashrae.org/Handbooks/F21/SI/F21_Ch15/F21_Ch15_si.aspx
- ASHRAE errata reprinting the 2021 Table 4: https://www.ashrae.org/file%20library/technical%20resources/publication%20errata%20and%20updates/90572_errata.pdf
- ASHRAE Handbook—Fundamentals 1993, Chapter 27, Eq. 3 and Table 1 (edge-of-glass correlation by spacer type,
  Arasteh 1989), scanned copy: https://aspen.gov/DocumentCenter/View/124
- EN 673 and EN ISO 10077-1 for the European cross-check (standards not public; constants as in the existing
  EN ISO 10077-1 calculator).

Validation points used in the tests (center of glass, Btu/h·ft²·°F): ASHRAE Table 4 double clear ½″ air 0.48;
Cardinal LoE-180 #3 argon 0.26, LoE²-272 0.25, LoE³-366 0.24, 366 + i89 0.20, 180/clear/180 ½″ argon 0.13;
Pilkington Energy Advantage #3 0.29.

## Glass

- Cardinal Glass, residential and commercial glazing data: https://www.cardinalcorp.com/wp-content/uploads/2024/12/CG09_12-2024.pdf ,
  https://www.cardinalcorp.com/wp-content/uploads/2023/11/CG06_11-2023.pdf ,
  https://www.cardinalcorp.com/wp-content/uploads/2025/08/CardinalTGG3.1_2025_080625.pdf ,
  https://www.cardinalcorp.com/wp-content/uploads/2024/03/Insulating-Glass-Brochure_v4.1_030724.pdf
- Guardian ClimaGuard (US): https://guardianglass.com/content/dam/guardianindustriesholdings/collateral/usca/brochure_climaguard_us_overview_0120.pdf
- Vitro IGU comparison data: https://www.vitroglazings.com/media/jztaar4f/32529_vit-igu-comparisons-data-sheets_2026_v7.pdf
- Pilkington Energy Advantage (distributor copy): https://syracuseglass.com/E-DOCS/Insulating%20Glass/EDOCS/Energy_Advantage_residential.pdf ;
  emittance: https://www.pilkington.com/-/media/pilkington/site-content/usa/window-manufacturers/technical-bulletins/ats138howloweworks20130114.pdf
- LBNL IGDB emissivities (IGSDB v2, marked for testing): https://igsdb-v2.herokuapp.com/products/clear-3/

## Energy codes and programs

- IECC 2024 residential (Table R402.1.3) and commercial (Table C402.5): https://www.iccsafe.org/wp-content/uploads/IECC-RE-PCD2.pdf ,
  https://www.iccsafe.org/wp-content/uploads/IECC-COM-PCD2.pdf ; final values cross-checked in IRC 2024 N1102 and a state
  adoption: https://up.codes/viewer/general-services-administration/irc-2024/chapter/11/re-energy-efficiency ,
  https://up.codes/viewer/utah/iecc-2024/chapter/CE_4/ce-commercial-energy-efficiency
- ASHRAE 90.1-2025 fenestration values (Addendum am to 90.1-2022, approved 2025-04-30):
  https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/90_1_2022_am_20250430.pdf
- ENERGY STAR Windows, Doors and Skylights Version 7.0:
  https://www.energystar.gov/sites/default/files/asset/document/ES_Residential_WDS_V7_Final%20Specification%202022.pdf
- ENERGY STAR transition plan (August 2026): https://www.energystar.gov/sites/default/files/2026-08/ENERGY%20STAR%20Transition%20Plan%20Final%2008.28.2026_508.pdf
- National Building Code of Canada 2020 (Table 9.36.2.7.-A, Table 1.3.1.2 references, Appendix C Table C-2):
  https://publications.gc.ca/collections/collection_2022/cnrc-nrc/NR24-28-2020-eng.pdf
- National Building Code of Canada 2025 (Table 9.36.2.7.-A unchanged, new Table 9.36.2.7.-B maximum SHGC by FDWR,
  Tier 5 Table 9.36.14.4, references NAFS-22, A440S1:19 and A440.2:22):
  https://publications.gc.ca/collections/collection_2026/cnrc-nrc/NR24-28-2025-eng.pdf
- National Energy Code of Canada for Buildings 2020 and 2025 (Tables 3.2.2.3 and 3.2.2.4; 3.2.4.3 air leakage):
  https://publications.gc.ca/collections/collection_2022/cnrc-nrc/NR24-24-2020-eng.pdf ,
  https://publications.gc.ca/collections/collection_2026/cnrc-nrc/NR24-24-2025-eng.pdf
- ENERGY STAR Canada v5.0 (U ≤ 1.22 or ER ≥ 34) and ER formula, archived NRCan page:
  http://web.archive.org/web/20261011073600/https://natural-resources.canada.ca/energy-efficiency/windows-doors-skylights-energy-star-canada-technical-specification
- ENERGY STAR Most Efficient 2025 (Canada): http://web.archive.org/web/20260906120122/https://natural-resources.canada.ca/energy-efficiency/energy-star/most-efficient-criteria-windows-sliding-glass-doors-2024
- ENERGY STAR Canada v6.0 first draft (July 2026): https://natural-resources.canada.ca/sites/admin/files/documents/2026-10/ENERGY-STARCanadaFenestrationspecification_V6_1stDraft.pdf

Energy Rating as implemented: ER = 57.76·SHGC − 21.90·U − 1.97·L75 + 40, U in W/(m²·K) and SHGC to two decimals,
L75 in L/(s·m²) to one decimal (mean of infiltration and exfiltration at 75 Pa), ER to an integer. The CSA A440.2:22
text itself was not read (paid standard).

## NAFS performance grade (Canada)

- NBC 2020 and NBC 2025 Table C-2 (q1/50, DRWP 1/5, HDD); see the NBC links above. © National Research Council of
  Canada. Commercial reproduction needs the NRC's written consent (Codes@nrc-cnrc.gc.ca); the values are embedded with
  attribution and a site-specific override. Parsed from the PDFs on 2026-12-07 into `content/data/canadaClimate.ts`.
- Fenestration Canada NAFS calculator (method reproduced; formulas read from its script):
  https://d84b48gt4ljty.cloudfront.net/assets/index-CsMDFpHB.js
- Alberta Municipal Affairs guideline, NAFS for Part 9 (Calgary 0.48 kPa → 972 Pa):
  https://www.rdh.com/app/uploads/2019/09/Guideline_NAFS_May11_2016.pdf
- Alberta STANDATA 14-BCV-003: https://open.alberta.ca/dataset/27900157-f850-4138-a964-b813f0921a3b/resource/cf09b847-e9a1-4f54-8e33-3aa046045bfd/download/14-bcv-003-winddataforlow-rise-buildings.pdf
- BCBEC, working with the Canadian Supplement (Victoria 0.57 kPa → 1,600 Pa for other buildings):
  https://bcbec.com/wp-content/uploads/2018/03/Al-part1-BCBEC-Working-with-the-Canadian-Supplement-2014-09-24.pdf
- BC Building Code 2024 bulletin B24-04 (windows, doors and skylights):
  https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/construction-industry/building-codes-and-standards/bulletins/2024-code/b24-04_windows_doors_and_skylights.pdf
- NAFS-22 publication: https://www.buildingenclosureonline.com/articles/91406-2022-north-american-fenestration-standard-published ;
  NAFS-26 publication: https://www.glassonweb.com/news/2026-north-american-fenestration-standard-published
- CSA A440S1:25 summary (fifth edition, for NAFS-22; not yet referenced by the NBC): https://standards.nimonik.com/products/csa/a440s1/

Not public, entered by the user instead of embedded: CSA A440S1 Table A.1 (1-in-10-year driving rain wind pressure).
