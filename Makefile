.PHONY: dev

# Chạy Laravel (:8000) và Next.js (:3000) cùng lúc; Ctrl+C dừng cả hai.
dev:
	@trap 'kill 0' INT TERM EXIT; \
	(cd server && php artisan serve) & \
	(cd client && npm run dev) & \
	wait
