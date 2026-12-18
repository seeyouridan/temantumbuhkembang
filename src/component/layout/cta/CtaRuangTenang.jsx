import ctaBg from "@/assets/images/stock-img/img11.jpg";
import ModalRuangTenang from "@/component/ui/modal/ModalRuangTenang";

function CtaRuangTenang() {
	return (
		<>
			<div className="px-[9%] py-8 mt-4 flex items-center justify-center relative w-full rounded-3xl overflow-hidden">
				<img
					src={ctaBg}
					alt="Stock Img"
					className="absolute inset-0 h-full w-full object-cover object-[5%_30%] -scale-x-100"
				/>

				<div className="absolute inset-0 bg-[#94967e]/80" />

				<div className="relative z-10 flex justify-between w-full">
					<div className="flex flex-col gap-1">
						<h3 className="text-lg font-bold text-[#ededed]">
							Punya gagasan untuk berkolaborasi?
						</h3>
						<p className="text-sm text-[#ededed]/80">
							Mari diskusikan kegiatan yang dapat kita kembangkan bersama.
						</p>
					</div>

					<div className="flex items-center">
						<button
							onClick={() => document.getElementById("my_modal_2").showModal()}
							className="btn text-[#ededed] p-1 lg:p-3 rounded-3xl lg:text-[16px] text-xs w-44"
						>
							Temui Kami{" "}
							<i className="fa-solid fa-arrow-right-long text-md -rotate-45"></i>
						</button>
					</div>
				</div>
			</div>

			<ModalRuangTenang />
		</>
	);
}

export default CtaRuangTenang;
