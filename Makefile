SHELL := /bin/sh

WEB_HOST ?= web
WEB_ROOT ?= /usr/share/caddy
STAGING  ?= lv-payfi-swap-deploy
DOMAINS  ?= btcfi1.fun btcfi2.fun btcfi3.fun btcfifive.fun btcfifour.fun btcfinew.fun btcfithree.fun btcfitwo.fun bridge.btcfirwa.fun

.PHONY: help build upload publish deploy verify caddy

help:
	@echo "make build    构建生产包"
	@echo "make upload   构建并上传到 $(WEB_HOST):~/$(STAGING)"
	@echo "make publish  同步到服务器 $(WEB_ROOT)"
	@echo "make deploy   build + upload + publish + verify"
	@echo "make verify   检查各域名访问状态"
	@echo "make caddy    上传并重载 Caddy 配置"

build:
	npm run build

upload: build
	rsync -az --delete dist/ $(WEB_HOST):$(STAGING)/

publish: upload
	ssh $(WEB_HOST) 'sudo rsync -a --delete $$HOME/$(STAGING)/ $(WEB_ROOT)/ && sudo chown -R root:root $(WEB_ROOT)'

deploy: publish verify

verify:
	ssh $(WEB_HOST) 'curl -s -o /dev/null -w "localhost  %{http_code}\n" http://localhost/'
	@for d in $(DOMAINS); do \
		curl -s -m 15 -o /dev/null -w "$$d  %{http_code} ssl=%{ssl_verify_result}\n" "https://$$d/" || echo "$$d 失败"; \
	done

caddy:
	scp -q deploy/Caddyfile $(WEB_HOST):/tmp/Caddyfile.lvpayfi
	ssh $(WEB_HOST) 'sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak.$$(date +%s) && sudo install -m 644 -o root -g root /tmp/Caddyfile.lvpayfi /etc/caddy/Caddyfile && sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy'
