<script lang="ts">
</script>
<svelte:head>
	<title>Privacy Policy</title>
</svelte:head>
<div class="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
	<div class="overflow-hidden">
		<div class="px-4 py-5 sm:p-6">
			<h1 class="text-3xl font-bold mb-8 text-center">Privacy Policy</h1>

			<div class="max-w-none space-y-6">
				<ol class="list-decimal pl-5 space-y-6">
					<li>
						<h2 class="text-xl font-bold">Introduction</h2>
						<p>
							This Privacy Policy (the “Policy”) explains how CorePay (the “Service”) collects,
							uses, discloses, and protects personal data when you visit or use our websites,
							documentation pages, APIs, payment-link gateway, embed generator, and
							webhook/signing infrastructure (collectively, the “Platform”).
						</p>
						<p>
							CorePay provides payment links, static embeds, and APIs that redirect payers to
							third-party payment providers and (where enabled) deliver signed webhook
							notifications to merchants. CorePay is an orchestration platform and a technical
							integration layer and does not itself process or execute payments.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Data Controller</h2>
						<p>
							CorePay is designed to operate without collecting personal data such as names,
							email addresses, government IDs, or payment card details.
						</p>

						<h3 class="font-semibold">What Personal Data We Collect</h3>
						<p>
							We collect only what is necessary to operate the Service, secure it, and support
							integrations.
						</p>

						<h3 class="font-semibold">Data you provide to us (primarily Merchants/Providers)</h3>
						<ul class="list-disc pl-5">
							<li>
								<strong>Webhook configuration data:</strong> webhook URL (stored only
								temporarily and deleted after 7 days applicable for once-off payments, with the
								exception of recurring payments), and where provided, technical configuration
								parameters required for delivery (e.g., environment flags, retry preferences
								where supported).
							</li>
							<li>
								<strong>Payment-link parameters:</strong> receiver identifiers, selected
								provider identifier, currency/asset, amount, and other fields you submit to
								generate a link or embed (note: these fields may include identifiers you choose
								to provide).
							</li>
							<li>
								<strong>Support communications:</strong> messages, email address, and any
								information you include when contacting support.
							</li>
						</ul>

						<h3 class="font-semibold">Data we collect automatically (users, payers, merchants)</h3>
						<ul class="list-disc pl-5">
							<li>
								<strong>Technical logs:</strong> We do not collect technical logs, but we may in
								the future collect: IP address, user agent, device/browser metadata, request
								timestamps, referrer URL (where provided by your browser), error logs, and basic
								security logs (e.g., rate-limit events).
							</li>
							<li>
								<strong>Operational identifiers:</strong> Payment ID, provider identifier,
								request/response metadata needed for troubleshooting and abuse prevention.
							</li>
						</ul>

						<h3 class="font-semibold">Data received from Providers (server-to-server reporting)</h3>
						<p>
							To support reconciliation and webhook delivery, Providers may send CorePay
							payment-status data linked to a Payment ID. Depending on the integration, this may
							include:
						</p>
						<ul class="list-disc pl-5">
							<li>payment status (e.g., created/paid/failed), amount, currency/asset, timestamp;</li>
							<li>sender/receiver identifiers as provided by the Provider;</li>
							<li>transaction reference(s) or hash(es), where applicable;</li>
							<li>
								any additional fields the Provider includes that are required for the
								integration.
							</li>
						</ul>
						<p>
							CorePay does not receive or store your full payment card number, CVV, online
							banking credentials, or private keys. Payment credentials are provided directly to
							the Provider or payment rail used to complete the transaction.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Definitions</h2>
						<ul class="list-disc pl-5">
							<li>
								“Personal Data” means information that identifies or can reasonably be linked
								to an individual.
							</li>
							<li>
								“Merchant” means a person/entity using CorePay to generate payment links/embeds
								or receive webhooks.
							</li>
							<li>
								“Payer” means a person who follows a CorePay link/embed to complete payment
								with a third-party provider.
							</li>
							<li>
								“Provider” means a third-party payment provider/exchange/integration used for
								payment flows.
							</li>
							<li>
								“Payment ID” means the identifier assigned to a payment flow for reconciliation
								and (where enabled) webhook delivery.
							</li>
						</ul>
					</li>

					<li>
						<h2 class="text-xl font-bold">Legal Bases for Processing</h2>
						<p>
							Where applicable data protection laws require a legal basis (e.g., GDPR, CPA,
							CCPA), we process personal data on one or more of the following bases:
						</p>
						<ul class="list-disc pl-5">
							<li>
								<strong>Performance of a contract:</strong> to provide the Service, generate
								links/embeds, deliver webhooks, and support integrations.
							</li>
							<li>
								<strong>Legitimate interests:</strong> to operate, secure, and improve the
								Service, prevent abuse, and maintain service integrity.
							</li>
							<li>
								<strong>Legal obligations:</strong> to comply with applicable laws, lawful
								requests, and enforcement obligations.
							</li>
							<li>
								<strong>Consent:</strong> where required (e.g., certain cookies/marketing). You
								may withdraw consent at any time without affecting processing already performed.
							</li>
						</ul>
					</li>

					<li>
						<h2 class="text-xl font-bold">International Transfers</h2>
						<p>
							CorePay may process and store data in jurisdictions where we or our service
							providers operate. Where required by law, we implement appropriate safeguards for
							international transfers (such as standard contractual clauses or equivalent
							measures).
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Data Security</h2>
						<p>
							We use appropriate technical and organisational measures to protect personal data,
							including access controls, encryption in transit, secure key management for webhook
							signing, monitoring, and least-privilege access. No system is completely secure;
							you are responsible for securing your own systems, including any webhook endpoints
							you operate.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Data Retention</h2>
						<p>
							We retain personal data only as long as necessary for the purposes described in
							this Policy, including to operate the Service, resolve disputes, enforce
							agreements, and comply with legal obligations. Typical retention categories
							include:
						</p>
						<ul class="list-disc pl-5">
							<li>
								Operational logs and security events: retained for a limited period for security
								and troubleshooting.
							</li>
							<li>
								Payment ID and webhook delivery records: retained as needed for reconciliation,
								dispute handling, and system integrity.
							</li>
							<li>Support communications: retained as needed to resolve issues and maintain records.</li>
						</ul>
						<p>Where feasible, we delete or anonymise data after the relevant retention period (7 days).</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Changes to This Policy</h2>
						<p>
							We may update this Policy from time to time. We will post the updated version on
							the Platform and update the “Last updated” date. Continued use of the Service after
							changes take effect indicates acceptance.
						</p>
					</li>

					<li>
						<h2 class="text-xl font-bold">Contact</h2>
						<p>
							Privacy questions or requests:
							<a href="mailto:support@corepay.money">support@corepay.money</a> or at
							<a href="https://corepay.money/support">https://corepay.money/support</a>.
						</p>
					</li>
				</ol>

				<p class="text-sm mt-8 text-right">
					Last Updated: <span>June 3, 2026</span>
				</p>
			</div>
		</div>
	</div>
</div>
