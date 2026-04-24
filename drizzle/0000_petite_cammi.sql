CREATE TABLE `products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`price` real NOT NULL,
	`category` text NOT NULL,
	`description` text,
	`image` text NOT NULL,
	`created_at` integer
);
