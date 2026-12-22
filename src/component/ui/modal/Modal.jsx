function Modal() {
	return (
		<>
			<dialog id="my_modal_1" className="modal">
				<div className="modal-box bg-[#f8f4e9] text-[#121212] max-w-xl">
					<form method="dialog">
						<button className="btn-sm btn-circle absolute right-4 cursor-pointer">
							<span className="hover:text-shadow-md hover:text-shadow-[#121212] duration-100">
								✕
							</span>
						</button>
					</form>

					<h3 className="font-bold lg:text-lg md:text-[16px] text-[14px] pb-2">
						Teman Tumbuh Kembang
					</h3>

					<hr />

					<div className="pt-4 text-center flex flex-col gap-4">
						<span className="text-[#121212]/60 lg:text-[14px] md:text-[12px] text-[10px]">
							MARI TERHUBUNG
						</span>
						<h1 className="heading lg:text-2xl md:text-xl text-[18px]">
							Bertumbuh Lebih Bermakna Bersama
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

							<a
								href="https://www.instagram.com/temantumbuh_kembang/"
								className="group relative block w-full overflow-hidden rounded-xl"
								target="_blank"
							>
								<div className="absolute inset-0 bg-[linear-gradient(100deg,#b96520,#bd9225)] md:opacity-0 opacity-100 transition-opacity duration-200 group-hover:opacity-100" />

								<div className="relative z-10 flex flex-row items-center md:gap-4 gap-2 p-2">
									<div className="bg-[#f8f4e9] p-2 text-[#121212] rounded-xl w-15 h-15 md:flex hidden">
										<div className="flex h-full w-full items-center">
											<i className="fa-brands fa-instagram text-4xl"></i>
										</div>
									</div>

									<div className="flex flex-col justify-center text-left">
										<p className="md:text-[16px] text-[14px]">
											<b>Instagram</b>
										</p>
										<p className="md:text-[16px] text-[12px]">
											@temantumbuh_kembang
										</p>
									</div>

									<div className="ml-auto p-4">
										<i className="fa-solid fa-arrow-right-long -rotate-45"></i>
									</div>
								</div>
							</a>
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

export default Modal;
