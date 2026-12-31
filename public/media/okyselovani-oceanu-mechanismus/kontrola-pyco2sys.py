# Klimatologie.eu, 2026. CC BY 4.0.
# Nezávislá kontrola výpočtu vzorek-vody.mjs programem PyCO2SYS 1.8.3.4
# (Humphreys a kol. 2022, https://doi.org/10.5194/gmd-15-15-2022).
# Instalace: pip install PyCO2SYS==1.8.3.4
# Spuštění:  python kontrola-pyco2sys.py > pyco2sys-kontrola.csv
#
# Volby: K1 a K2 Lueker a kol. 2000 (10), KSO4 Dickson 1990 (1), celkový bor
# Uppström 1974 (1), KF Dickson a Riley 1979 (1), celková stupnice pH (1),
# bez fosforečnanů a křemičitanů, tlak 1 atm.
import PyCO2SYS as pyco2

points = [  # alkalinita µmol/kg, pCO2 µatm, teplota °C, slanost
    (2303, 340, 25, 35), (2303, 372, 25, 35), (2303, 280, 25, 35), (2303, 560, 25, 35),
    (2303, 340, 20, 35), (2303, 400, 30, 35), (2250, 400, 18, 34),
]
names = ["pH_total", "aqueous_CO2", "bicarbonate", "carbonate", "dic", "k_CO2",
         "k_carbonic_1", "k_carbonic_2", "k_borate", "k_water", "fugacity_factor", "total_borate"]
print("alkalinity,pco2,temperature,salinity," + ",".join(names))
for alkalinity, pco2, temperature, salinity in points:
    result = pyco2.sys(
        par1=alkalinity, par1_type=1, par2=pco2, par2_type=4, temperature=temperature,
        salinity=salinity, opt_k_carbonic=10, opt_k_bisulfate=1, opt_total_borate=1,
        opt_k_fluoride=1, opt_pH_scale=1, total_silicate=0, total_phosphate=0)
    print(f"{alkalinity},{pco2},{temperature},{salinity}," + ",".join(f"{float(result[name]):.8g}" for name in names))
