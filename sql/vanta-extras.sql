-- Tables used by resources in this recipe that don't ship their own SQL.
-- Every statement is safe to run again.

-- Player warnings, written and read by qb-adminmenu.
CREATE TABLE IF NOT EXISTS `player_warns` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `senderIdentifier` varchar(50) DEFAULT NULL,
  `targetIdentifier` varchar(50) DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `warnId` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `targetIdentifier` (`targetIdentifier`),
  KEY `warnId` (`warnId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
