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
| `[vanta]` | [vanta-core](https://github.com/Vanta-Core-FiveM/vanta-core), [vanta-multicharacter](https://github.com/Vanta-Core-FiveM/vanta-multicharacter), [vanta-spawn](https://github.com/Vanta-Core-FiveM/vanta-spawn), [vanta-target](https://github.com/Vanta-Core-FiveM/vanta-target), [vanta-inventory](https://github.com/Vanta-Core-FiveM/vanta-inventory), [vanta-clothing](https://github.com/Vanta-Core-FiveM/vanta-clothing), [vanta-hud](https://github.com/Vanta-Core-FiveM/vanta-hud), [vanta-smallresources](https://github.com/Vanta-Core-FiveM/vanta-smallresources), [vanta-phone](https://github.com/Vanta-Core-FiveM/vanta-phone), [vanta-ambulancejob](https://github.com/Vanta-Core-FiveM/vanta-ambulancejob), [vanta-banking](https://github.com/Vanta-Core-FiveM/vanta-banking), [vanta-weathersync](https://github.com/Vanta-Core-FiveM/vanta-weathersync), [vanta-chat](https://github.com/Vanta-Core-FiveM/vanta-chat), [vanta-vehiclekeys](https://github.com/Vanta-Core-FiveM/vanta-vehiclekeys) |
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
