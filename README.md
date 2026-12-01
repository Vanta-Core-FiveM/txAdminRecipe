# Vanta Core txAdmin Recipe

Sets up a minimal FiveM roleplay server on [Vanta Core](https://github.com/Vanta-Core-FiveM/vanta-core) with [txAdmin](https://github.com/citizenfx/txAdmin): players can connect, create or pick a character, spawn, and interact with the world through targeting, and carry items in an inventory.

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
| `[vanta]` | [vanta-core](https://github.com/Vanta-Core-FiveM/vanta-core), [vanta-multicharacter](https://github.com/Vanta-Core-FiveM/vanta-multicharacter), [vanta-spawn](https://github.com/Vanta-Core-FiveM/vanta-spawn), [vanta-target](https://github.com/Vanta-Core-FiveM/vanta-target), [vanta-inventory](https://github.com/Vanta-Core-FiveM/vanta-inventory) |
| `[standalone]` | [oxmysql](https://github.com/overextended/oxmysql) |
| `[cfx-default]` | FiveM's default resources (map manager, spawn manager, base events and so on) |

txAdmin creates the database; vanta-core and vanta-inventory create their tables on first start, so there is no SQL to import.

There is no phone, clothing, jobs or voice yet. New characters spawn with a default look. Vanta Core keeps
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
