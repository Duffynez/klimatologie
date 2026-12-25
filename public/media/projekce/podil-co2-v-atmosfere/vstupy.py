"""Připraví dva malé vstupní soubory z veřejných zdrojů.

scenare.csv  emise CO₂ a předepsaná koncentrace pro scénáře SSP a RCP
             (RCMIP 5.1.0, DOI 10.5281/zenodo.4589756, CC BY-SA 4.0)
mereni.csv   světové emise podle Global Carbon Budget 2026 v převzetí Our World in Data (CC BY 4.0),
             světová koncentrace CO₂ a její roční přírůstek podle NOAA GML
Vyžaduje pandas. Spuštění: python3 vstupy.py
"""

from pathlib import Path

import pandas as pd

OUT = Path(__file__).resolve().parent
RCMIP = "https://zenodo.org/api/records/4589756/files/rcmip-{}-annual-means-v5-1-0.csv/content"
OWID = "https://raw.githubusercontent.com/owid/co2-data/master/owid-co2-data.csv"
NOAA = "https://raw.githubusercontent.com/datasets/co2-ppm/main/data/{}.csv"  # kopie tabulek NOAA GML
SCENARIOS = {"ssp119": "CMIP6", "ssp126": "CMIP6", "ssp245": "CMIP6", "ssp370": "CMIP6", "ssp585": "CMIP6",
             "rcp26": "CMIP5", "rcp45": "CMIP5", "rcp60": "CMIP5", "rcp85": "CMIP5"}
MT_PER_GTC = 3664.0


def scenarios(emissions, concentrations):
    frames = []
    for scenario, era in SCENARIOS.items():
        first, last = (1850, 2100) if era == "CMIP6" else (2000, 2100)
        years = [str(y) for y in range(first, last + 1)]

        def series(table, variable):
            rows = table[(table.Region == "World") & (table.Variable == variable)
                         & (table.Scenario == scenario) & (table.Mip_Era == era)]
            return pd.to_numeric(rows.iloc[0][years]).astype(float).interpolate().values

        frames.append(pd.DataFrame({
            "scenar": scenario, "rok": range(first, last + 1),
            "fosilni_gtc": (series(emissions, "Emissions|CO2|MAGICC Fossil and Industrial") / MT_PER_GTC).round(4),
            "vyuziti_pudy_gtc": (series(emissions, "Emissions|CO2|MAGICC AFOLU") / MT_PER_GTC).round(4),
            "co2_ppm": series(concentrations, "Atmospheric Concentrations|CO2").round(3)}))
    return pd.concat(frames)


def measured():
    table = pd.read_csv(OWID)
    world = table[table.country == "World"].set_index("year").loc[1850:]
    growth = pd.read_csv(NOAA.format("co2-gr-gl")).set_index("Year")
    level = pd.read_csv(NOAA.format("co2-annmean-gl")).set_index("Year")
    return pd.DataFrame({
        "fosilni_gtc": (world.co2 / MT_PER_GTC).round(4),
        "vyuziti_pudy_gtc": (world.land_use_change_co2 / MT_PER_GTC).round(4),
        "prirustek_ppm": growth["Annual Increase"], "prirustek_nejistota_ppm": growth["Uncertainty"],
        "co2_ppm": level["Mean"]}).rename_axis("rok").loc[1850:2025]


if __name__ == "__main__":
    scenarios(pd.read_csv(RCMIP.format("emissions")), pd.read_csv(RCMIP.format("concentrations"))).to_csv(
        OUT / "scenare.csv", index=False)
    measured().to_csv(OUT / "mereni.csv")
