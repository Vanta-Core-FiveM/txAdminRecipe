# Vanta Core txAdmin Recipe

Sets up a minimal FiveM roleplay server on [Vanta Core](https://github.com/Vanta-Core-FiveM/vanta-core) with [txAdmin](https://github.com/citizenfx/txAdmin): players can connect, create a character and design their look, spawn, use targeting, carry items, shop for clothes, see their status, money and speed on the HUD, and eat, drink, buckle up and wash their car.

## Using it

1. In txAdmin's setup, choose **Remote URL Template**.
2. Paste this URL:

   ```
   https://raw.githubusercontent.com/Vanta-Core-FiveM/txAdminRecipe/main/vanta.yaml
   ```

3. Follow the rest of the setup. txAdmin downloads the resources, creates the database tables and writes `server.cfg`.

## What it installs

| Folder | Contents |
|---|---|
| `[vanta]` | [vanta-core](https://github.com/Vanta-Core-FiveM/vanta-core), [vanta-multicharacter](https://github.com/Vanta-Core-FiveM/vanta-multicharacter), [vanta-spawn](https://github.com/Vanta-Core-FiveM/vanta-spawn), [vanta-target](https://github.com/Vanta-Core-FiveM/vanta-target), [vanta-inventory](https://github.com/Vanta-Core-FiveM/vanta-inventory), [vanta-clothing](https://github.com/Vanta-Core-FiveM/vanta-clothing), [vanta-hud](https://github.com/Vanta-Core-FiveM/vanta-hud), [vanta-smallresources](https://github.com/Vanta-Core-FiveM/vanta-smallresources), [vanta-phone](https://github.com/Vanta-Core-FiveM/vanta-phone), [vanta-ambulancejob](https://github.com/Vanta-Core-FiveM/vanta-ambulancejob), [vanta-banking](https://github.com/Vanta-Core-FiveM/vanta-banking), [vanta-weathersync](https://github.com/Vanta-Core-FiveM/vanta-weathersync), [vanta-chat](https://github.com/Vanta-Core-FiveM/vanta-chat), [vanta-vehiclekeys](https://github.com/Vanta-Core-FiveM/vanta-vehiclekeys), [vanta-garages](https://github.com/Vanta-Core-FiveM/vanta-garages), [vanta-vehicleshop](https://github.com/Vanta-Core-FiveM/vanta-vehicleshop), [vanta-doorlock](https://github.com/Vanta-Core-FiveM/vanta-doorlock), [vanta-weapons](https://github.com/Vanta-Core-FiveM/vanta-weapons), [vanta-fuel](https://github.com/Vanta-Core-FiveM/vanta-fuel), [vanta-shops](https://github.com/Vanta-Core-FiveM/vanta-shops), [vanta-interior](https://github.com/Vanta-Core-FiveM/vanta-interior), [vanta-houses](https://github.com/Vanta-Core-FiveM/vanta-houses), [vanta-apartments](https://github.com/Vanta-Core-FiveM/vanta-apartments), [vanta-adminmenu](https://github.com/Vanta-Core-FiveM/vanta-adminmenu), [vanta-radialmenu](https://github.com/Vanta-Core-FiveM/vanta-radialmenu), [vanta-scoreboard](https://github.com/Vanta-Core-FiveM/vanta-scoreboard), [vanta-radio](https://github.com/Vanta-Core-FiveM/vanta-radio), [vanta-loading](https://github.com/Vanta-Core-FiveM/vanta-loading), [vanta-crafting](https://github.com/Vanta-Core-FiveM/vanta-crafting) |
| `[jobs]` | [vanta-cityhall](https://github.com/Vanta-Core-FiveM/vanta-cityhall), [vanta-management](https://github.com/Vanta-Core-FiveM/vanta-management), [vanta-policejob](https://github.com/Vanta-Core-FiveM/vanta-policejob), [vanta-prison](https://github.com/Vanta-Core-FiveM/vanta-prison), [vanta-mechanicjob](https://github.com/Vanta-Core-FiveM/vanta-mechanicjob), [vanta-newsjob](https://github.com/Vanta-Core-FiveM/vanta-newsjob), [vanta-taxijob](https://github.com/Vanta-Core-FiveM/vanta-taxijob), [vanta-towjob](https://github.com/Vanta-Core-FiveM/vanta-towjob), [vanta-busjob](https://github.com/Vanta-Core-FiveM/vanta-busjob), [vanta-garbagejob](https://github.com/Vanta-Core-FiveM/vanta-garbagejob), [vanta-truckerjob](https://github.com/Vanta-Core-FiveM/vanta-truckerjob), [vanta-hotdogjob](https://github.com/Vanta-Core-FiveM/vanta-hotdogjob), [vanta-recyclejob](https://github.com/Vanta-Core-FiveM/vanta-recyclejob), [vanta-vineyard](https://github.com/Vanta-Core-FiveM/vanta-vineyard), [vanta-diving](https://github.com/Vanta-Core-FiveM/vanta-diving), [vanta-pawnshop](https://github.com/Vanta-Core-FiveM/vanta-pawnshop), [vanta-vehiclesales](https://github.com/Vanta-Core-FiveM/vanta-vehiclesales) |
| `[crime]` | [vanta-storerobbery](https://github.com/Vanta-Core-FiveM/vanta-storerobbery), [vanta-houserobbery](https://github.com/Vanta-Core-FiveM/vanta-houserobbery), [vanta-jewelery](https://github.com/Vanta-Core-FiveM/vanta-jewelery), [vanta-bankrobbery](https://github.com/Vanta-Core-FiveM/vanta-bankrobbery), [vanta-truckrobbery](https://github.com/Vanta-Core-FiveM/vanta-truckrobbery), [vanta-scrapyard](https://github.com/Vanta-Core-FiveM/vanta-scrapyard), [vanta-drugs](https://github.com/Vanta-Core-FiveM/vanta-drugs), [vanta-weed](https://github.com/Vanta-Core-FiveM/vanta-weed), [vanta-crypto](https://github.com/Vanta-Core-FiveM/vanta-crypto), [vanta-lapraces](https://github.com/Vanta-Core-FiveM/vanta-lapraces), [vanta-streetraces](https://github.com/Vanta-Core-FiveM/vanta-streetraces) |
| `[prison_map]` | [prison_map](https://github.com/qbcore-fivem/prison_map) (prison interior) |
| `[maps]` | [hospital_map](https://github.com/qbcore-fivem/hospital_map) (Pillbox hospital), [dealer_map](https://github.com/qbcore-fivem/dealer_map) (car dealership) |
| `[standalone]` | [oxmysql](https://github.com/overextended/oxmysql), [pma-voice](https://github.com/AvarianKnight/pma-voice) (voice chat and phone call audio), [bob74_ipl](https://github.com/Bob74/bob74_ipl) (building interiors) |
| `[cfx-default]` | FiveM's default resources (map manager, spawn manager, base events and so on) |

txAdmin creates the database; the Vanta resources create their tables on first start, so there is no SQL to import.

The EMS job is included; other jobs are still to come. Vanta Core keeps
QBCore compatibility on, so qb resources can be added to `resources` and `server.cfg` while Vanta versions are built.

## After installing

Give yourself full permissions by adding your license to `server.cfg`:

```cfg
add_principal identifier.license:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx vanta.god
```

Change the language with `setr vanta_locale`.

## Checking the recipe

`node tools/validate_recipe.js --remote` checks the recipe's structure and that every repo, branch, download and
SQL file it uses exists. It runs on GitHub on every push and weekly.

## License

GPL-3.0, see [LICENSE](LICENSE).
