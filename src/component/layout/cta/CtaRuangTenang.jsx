import ctaBg from "@/assets/images/stock-img/img11.jpg";
import ModalRuangTenang from "@/component/ui/modal/ModalRuangTenang";

function CtaRuangTenang() {
	return (
		<>
			<div className="px-[9%] py-8 mt-4 flex items-center justify-center relative w-full rounded-3xl overflow-hidden">
				<img
					src={ctaBg}
					alt=""
					className="absolute inset-0 h-full w-full object-cover object-[5%_30%] -scale-x-100"
				/>

				<div className="absolute inset-0 bg-[#94967e]/80" />

				<div className="relative z-10 flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left w-full">
					<div className="flex flex-col gap-1 min-w-0">
						<h3 className="text-base sm:text-lg font-bold text-[#ededed]">
							Punya gagasan untuk berkolaborasi?
						</h3>
						<p className="text-xs sm:text-sm text-[#ededed]/80">
							Mari diskusikan kegiatan yang dapat kita kembangkan bersama.
						</p>
					</div>

					<button
						onClick={() => document.getElementById("my_modal_2").showModal()}
						className="btn shrink-0 w-full sm:w-44 rounded-3xl text-[#ededed] text-sm lg:text-[16px] p-3"
					>
						Temui Kami
						<i className="fa-solid fa-arrow-right-long -rotate-45"></i>
					</button>
				</div>
			</div>

			<ModalRuangTenang />
		</>
	);
}

export default CtaRuangTenang;
