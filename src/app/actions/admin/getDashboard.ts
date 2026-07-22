import { retailContainer } from "@/contexts/backend/shared/infrastructure/RetailContainer";
import { type DashboardResponse, DashboardGetter } from "@/contexts/frontend/retail/application/dashboard/DashboardGetter";

export function getDashboard(): Promise<DashboardResponse> {
	return new DashboardGetter(retailContainer.ordersLister, retailContainer.lowStockLister).get();
}
