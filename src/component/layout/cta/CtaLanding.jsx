import Modal from "@/component/ui/modal/Modal";

function CtaLanding() {
	return (
		<>
			<div className="flex flex-col gap-8 translate-y-20">
				<div className="text-center flex flex-col gap-4 bg-[#f8f4e9] border border-[#121212] rounded-3xl py-8 px-8">
					<span className="text-[#121212]/60">MARI TERHUBUNG</span>
					<h1 className="heading">Bertumbuh Lebih Bermakna Bersama</h1>
					<p className="text-[#121212] text-[20px]">
						Punya cerita, ingin berkolaborasi, atau tertarik menjadi bagian dari
						Teman Tumbuh Kembang? Kami senang mendengar mu
					</p>
                    
					<button
						onClick={() => document.getElementById("my_modal_1").showModal()}
						className="btn text-[#ededed] p-1 lg:p-3 rounded-3xl lg:text-[16px] text-xs w-52 m-auto"
					>
						Kenali Lebih Dekat{" "}
						<i className="fa-solid fa-arrow-right-long text-md"></i>
					</button>
				</div>
			</div>

			<Modal />
		</>
	);
}

export default CtaLanding;
