import LinkCta from "@/component/ui/LinkCta";

function ModalRuangTenang() {
	return (
		<>
			<dialog id="my_modal_2" className="modal">
				<div className="modal-box bg-[#f8f4e9] text-[#121212] max-w-xl">
					<form method="dialog">
						<button className="btn-sm btn-circle absolute right-4 cursor-pointer">
							<span className="hover:text-shadow-md hover:text-shadow-[#121212] duration-100">
								✕
							</span>
						</button>
					</form>

					<h3 className="font-bold lg:text-lg md:text-[16px] text-[14px] pb-2">
						Ruang Tenang
					</h3>

					<hr />

					<div className="pt-4 text-center flex flex-col gap-4">
						<span className="text-[#121212]/60 lg:text-[14px] md:text-[12px] text-[10px]">
							KENALI LEBIH DALAM
						</span>
						<h1 className="heading lg:text-2xl md:text-xl text-[18px]">
							Mari Terhubung
						</h1>
						<p className="text-[#121212] md:text-[16px] text-[14px]">
							Punya cerita, ingin berkolaborasi, atau sekadar ingin mengenal
							kami lebih dekat? Kami senang mendengar dari kamu.
						</p>

						<div
							className="w-full h-auto m-auto rounded-2xl p-4 text-[#ededed]"
							style={{
								background: "linear-gradient(100deg, #d47a2a, #d4a835)",
							}}
						>
							<div className="text-left pb-2">
								<h1 className="md:text-[16px] text-[12px]">
									<b>Temui kami di media sosial</b>
								</h1>
							</div>

							<LinkCta />
						</div>

						<small className="text-[#121212]/60 md:text-[12px] text-[9px]">
							Teman Tumbuh Kembang · Ruang untuk bertumbuh bersama.
						</small>
					</div>
				</div>
			</dialog>
		</>
	);
}

export default ModalRuangTenang;
