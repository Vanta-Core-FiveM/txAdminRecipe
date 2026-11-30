# Vanta Core txAdmin Recipe

Sets up a complete FiveM roleplay server on [Vanta Core](https://github.com/Vanta-Core-FiveM/vanta-core) with [txAdmin](https://github.com/citizenfx/txAdmin).

## Using it

1. In txAdmin's setup, choose **Remote URL Template**.
2. Paste this URL:

   ```
   https://raw.githubusercontent.com/Vanta-Core-FiveM/txAdminRecipe/main/vanta.yaml
   ```

3. Follow the rest of the setup. txAdmin downloads every resource, creates the database tables and writes `server.cfg`.

## What it installs

| Folder | Contents |
|---|---|
| `[vanta]` | vanta-core, vanta-multicharacter, vanta-spawn |
| `[qb]` | The QBCore gameplay resources (jobs, inventory, phone, housing, vehicles and more), running through Vanta Core's QBCore compatibility |
| `[standalone]` | oxmysql, PolyZone, menuv, progressbar, interact-sound, connectqueue, safecracker, screencapture, bob74_ipl |
| `[voice]` | pma-voice, qb-radio |
| `[defaultmaps]` | hospital, dealer and prison maps |

The qb resources load Vanta Core's locale file (`@vanta-core/shared/locale.lua`); the recipe patches their `fxmanifest.lua` for this.

## Database

Tables come from the SQL file each resource ships, run in this order: `vanta-core/vanta.sql` first, then each qb resource's own file, then [`sql/vanta-extras.sql`](sql/vanta-extras.sql) for tables no resource ships (`player_warns`).

`qb-vehicleshop`'s `vehshop.sql` is skipped: `qb-garages` already creates `player_vehicles` with the same finance columns, and the `ALTER TABLE` statements in `vehshop.sql` would fail on it.

## After installing

Give yourself full permissions by adding your license to `server.cfg`:

```cfg
add_principal identifier.license:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx vanta.god
```

Change the language with `setr vanta_locale` and `setr qb_locale` (keep them the same).

## License

GPL-3.0, see [LICENSE](LICENSE).
