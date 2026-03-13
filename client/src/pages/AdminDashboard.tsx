import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  Users, Camera, BookOpen, DollarSign, CheckCircle2, XCircle, Clock,
  BarChart3, Settings, LogOut, Shield, TrendingUp, AlertCircle, Loader2,
  ChevronDown, ChevronUp, Image as ImageIcon, Star, MapPin, Briefcase,
  Calendar, Plus, Trash2, Edit2, Save, X, Ban, Check, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { AdminLayout } from "@/components/layouts/AdminLayout";

type Tab = "overview" | "photographers" | "users" | "bookings" | "payments" | "services";

const ONBOARDING_STEPS = ["Profile", "Services", "Availability", "Portfolio"];
const BOOKING_STATUSES = ["pending", "accepted", "rejected", "in_progress", "completed", "cancelled"] as const;

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  // ─── Queries ───────────────────────────────────────────────────────────────
  const statsQuery = trpc.admin.getStats.useQuery();
  const photographersQuery = trpc.admin.getPhotographers.useQuery({ limit: 100, offset: 0 });
  const usersQuery = trpc.admin.getUsers.useQuery({ limit: 100, offset: 0 });
  const bookingsQuery = trpc.admin.getBookings.useQuery({ limit: 100, offset: 0 });
  const transactionsQuery = trpc.admin.getTransactions.useQuery({ limit: 100, offset: 0 });
  const servicesQuery = trpc.services.list.useQuery();
  const pricingQuery = trpc.services.pricingRules.useQuery();

  const utils = trpc.useUtils();

  // Typed row arrays to avoid never[] union type issues
  const bookingRows = (bookingsQuery.data?.rows ?? []) as any[];
  const userRows = (usersQuery.data?.rows ?? []) as any[];
  const photographerRows = (photographersQuery.data?.rows ?? []) as any[];

  // ─── Photographer mutations ─────────────────────────────────────────────────
  const approvePhotographerMutation = trpc.admin.approvePhotographer.useMutation({
    onSuccess: (_, vars) => {
      toast.success(vars.approve ? "Photographer approved!" : "Photographer rejected");
      utils.admin.getPhotographers.invalidate();
      utils.admin.getStats.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  // ─── User mutations ─────────────────────────────────────────────────────────
  const updateUserRoleMutation = trpc.admin.updateUserRole.useMutation({
    onSuccess: () => { toast.success("Role updated"); utils.admin.getUsers.invalidate(); },
    onError: (err) => toast.error(err.message),
  });
  const deactivateUserMutation = trpc.admin.deactivateUser.useMutation({
    onSuccess: () => { toast.success("User status updated"); utils.admin.getUsers.invalidate(); },
    onError: (err) => toast.error(err.message),
  });
  const deleteUserMutation = trpc.admin.deleteUser.useMutation({
    onSuccess: () => { toast.success("User deactivated"); utils.admin.getUsers.invalidate(); },
    onError: (err) => toast.error(err.message),
  });

  // ─── Booking mutations ──────────────────────────────────────────────────────
  const updateBookingStatusMutation = trpc.admin.updateBookingStatus.useMutation({
    onSuccess: () => { toast.success("Booking updated"); utils.admin.getBookings.invalidate(); utils.admin.getStats.invalidate(); },
    onError: (err) => toast.error(err.message),
  });
  const deleteBookingMutation = trpc.admin.deleteBooking.useMutation({
    onSuccess: () => { toast.success("Booking cancelled"); utils.admin.getBookings.invalidate(); },
    onError: (err) => toast.error(err.message),
  });

  // ─── Service mutations ──────────────────────────────────────────────────────
  const createServiceMutation = trpc.admin.createService.useMutation({
    onSuccess: () => {
      toast.success("Service created");
      utils.services.list.invalidate();
      setNewService({ name: "", description: "", serviceType: "base", basePrice: 0, deliveryTime: "" });
      setShowNewServiceForm(false);
    },
    onError: (err) => toast.error(err.message),
  });
  const updateServiceMutation = trpc.admin.updateService.useMutation({
    onSuccess: () => { toast.success("Service updated"); utils.services.list.invalidate(); setEditingServiceId(null); },
    onError: (err) => toast.error(err.message),
  });
  const deleteServiceMutation = trpc.admin.deleteService.useMutation({
    onSuccess: () => { toast.success("Service deactivated"); utils.services.list.invalidate(); },
    onError: (err) => toast.error(err.message),
  });

  // ─── Pricing mutations ──────────────────────────────────────────────────────
  const createPricingMutation = trpc.admin.createPricingRule.useMutation({
    onSuccess: () => {
      toast.success("Pricing rule created");
      utils.services.pricingRules.invalidate();
      setNewPricing({ minSqft: 0, maxSqft: null, price: 0, label: "" });
      setShowNewPricingForm(false);
    },
    onError: (err) => toast.error(err.message),
  });
  const updatePricingMutation = trpc.admin.updatePricingRule.useMutation({
    onSuccess: () => { toast.success("Pricing updated"); utils.services.pricingRules.invalidate(); setEditingPricingId(null); },
    onError: (err) => toast.error(err.message),
  });
  const deletePricingMutation = trpc.admin.deletePricingRule.useMutation({
    onSuccess: () => { toast.success("Pricing rule deleted"); utils.services.pricingRules.invalidate(); },
    onError: (err) => toast.error(err.message),
  });

  // ─── Local UI state ─────────────────────────────────────────────────────────
  const stats = statsQuery.data;
  const [expandedPhotographerId, setExpandedPhotographerId] = useState<number | null>(null);
  const [photographerFilter, setPhotographerFilter] = useState<"all" | "pending" | "approved">("all");

  // Service editing state
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
  const [editServiceData, setEditServiceData] = useState<{ name: string; description: string; basePrice: number; serviceType: "base" | "addon"; deliveryTime: string; isActive: boolean }>({ name: "", description: "", basePrice: 0, serviceType: "base", deliveryTime: "", isActive: true });
  const [showNewServiceForm, setShowNewServiceForm] = useState(false);
  const [newService, setNewService] = useState<{ name: string; description: string; serviceType: "base" | "addon"; basePrice: number; deliveryTime: string }>({ name: "", description: "", serviceType: "base", basePrice: 0, deliveryTime: "" });

  // Pricing editing state
  const [editingPricingId, setEditingPricingId] = useState<number | null>(null);
  const [editPricingData, setEditPricingData] = useState<{ price: number; label: string; minSqft: number; maxSqft: number | null }>({ price: 0, label: "", minSqft: 0, maxSqft: null });
  const [showNewPricingForm, setShowNewPricingForm] = useState(false);
  const [newPricing, setNewPricing] = useState<{ minSqft: number; maxSqft: number | null; price: number; label: string }>({ minSqft: 0, maxSqft: null, price: 0, label: "" });

  // Photographer detail query
  const photographerDetailQuery = trpc.admin.getPhotographerDetail.useQuery(
    { photographerId: expandedPhotographerId! },
    { enabled: expandedPhotographerId !== null, refetchOnWindowFocus: false }
  );

  // ─── Helpers ────────────────────────────────────────────────────────────────
  const statusColor = (status: string) => {
    switch (status) {
      case "confirmed": case "completed": case "accepted": return "text-green-600 bg-green-50";
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "cancelled": case "rejected": return "text-red-600 bg-red-50";
      case "in_progress": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "photographers", label: "Photographers", icon: Camera },
    { id: "users", label: "Users", icon: Users },
    { id: "bookings", label: "Bookings", icon: BookOpen },
    { id: "payments", label: "Payments", icon: DollarSign },
    { id: "services", label: "Services", icon: Settings },
  ];

  const filteredPhotographers = (photographersQuery.data?.rows ?? []).filter((p: any) => {
    if (photographerFilter === "pending") return !p.photographer.isApproved;
    if (photographerFilter === "approved") return p.photographer.isApproved;
    return true;
  });

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-100 flex flex-col min-h-screen fixed left-0 top-0 bottom-0 z-30 hidden md:flex">
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Snapty Admin</p>
              <p className="text-xs text-gray-400">{user?.name ?? "Admin"}</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.id === "photographers" && (stats?.pendingApprovals ?? 0) > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {stats?.pendingApprovals}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => logout()}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-30 md:hidden">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-0 flex flex-col items-center py-2 px-1 text-xs transition ${
                  activeTab === tab.id ? "text-blue-600" : "text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 pb-20 md:pb-0">
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 capitalize">{activeTab}</h1>
            <p className="text-sm text-gray-500">Snapty Admin Panel</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => {
            statsQuery.refetch();
            photographersQuery.refetch();
            usersQuery.refetch();
            bookingsQuery.refetch();
            transactionsQuery.refetch();
            servicesQuery.refetch();
            pricingQuery.refetch();
          }} className="rounded-xl gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </Button>
        </div>

        <div className="p-4 md:p-6">

          {/* ── OVERVIEW ─────────────────────────────────────────────────────── */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {statsQuery.isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "Total Users", value: stats?.totalUsers ?? 0, icon: Users, color: "blue", sub: "Registered clients" },
                      { label: "Photographers", value: stats?.totalPhotographers ?? 0, icon: Camera, color: "purple", sub: `${stats?.pendingApprovals ?? 0} pending` },
                      { label: "Total Bookings", value: stats?.totalBookings ?? 0, icon: BookOpen, color: "green", sub: "All time" },
                      { label: "Revenue", value: `$${parseFloat(String(stats?.totalRevenue ?? 0)).toFixed(0)}`, icon: DollarSign, color: "yellow", sub: "Total collected" },
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4">
                          <div className={`w-10 h-10 rounded-xl bg-${stat.color}-50 flex items-center justify-center mb-3`}>
                            <Icon className={`w-5 h-5 text-${stat.color}-500`} />
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-xs font-medium text-gray-600 mt-0.5">{stat.label}</p>
                          <p className="text-xs text-gray-400">{stat.sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Onboarding Funnel */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-4">
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Photographer Onboarding</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-green-50 rounded-xl p-3">
                        <p className="text-xl font-bold text-green-700">{stats?.completedOnboarding ?? 0}</p>
                        <p className="text-xs text-green-600 font-medium">Completed all steps</p>
                      </div>
                      <div className="bg-orange-50 rounded-xl p-3">
                        <p className="text-xl font-bold text-orange-700">{stats?.incompleteOnboarding ?? 0}</p>
                        <p className="text-xs text-orange-600 font-medium">Incomplete onboarding</p>
                      </div>
                    </div>
                    {(stats?.totalPhotographers ?? 0) > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Completion rate</span>
                          <span>{Math.round(((stats?.completedOnboarding ?? 0) / (stats?.totalPhotographers ?? 1)) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full transition-all"
                            style={{ width: `${Math.round(((stats?.completedOnboarding ?? 0) / (stats?.totalPhotographers ?? 1)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pending Approval Alert */}
                  {(stats?.pendingApprovals ?? 0) > 0 && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-amber-800">{stats?.pendingApprovals} photographer{(stats?.pendingApprovals ?? 0) > 1 ? "s" : ""} awaiting approval</p>
                          <p className="text-xs text-amber-600">Review and approve photographer profiles</p>
                        </div>
                      </div>
                      <Button size="sm" onClick={() => setActiveTab("photographers")} className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl">
                        Review
                      </Button>
                    </div>
                  )}

                  {/* Recent Bookings */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold text-gray-900">Recent Bookings</h3>
                      <button onClick={() => setActiveTab("bookings")} className="text-xs text-blue-600 font-medium flex items-center gap-1">
                        View all <ChevronDown className="w-3 h-3 rotate-[-90deg]" />
                      </button>
                    </div>
                    {bookingsQuery.isLoading ? (
                      <div className="flex justify-center py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-500" /></div>
                    ) : bookingRows.length === 0 ? (
                      <p className="text-center text-gray-400 py-4 text-sm">No bookings yet</p>
                    ) : (
                      <div className="space-y-2">
                        {bookingRows.slice(0, 5).map((item: any) => {
                          const b = item.booking;
                          return (
                            <div key={b.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                              <div>
                                <p className="text-sm font-medium text-gray-800">{b.bookingCode}</p>
                                <p className="text-xs text-gray-400">{item.clientName ?? "Client"}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-gray-900">${parseFloat(String(b.totalPrice ?? 0)).toFixed(0)}</p>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(b.status)}`}>{b.status}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── PHOTOGRAPHERS ────────────────────────────────────────────────── */}
          {activeTab === "photographers" && (
            <div className="space-y-4">
              {/* Filter */}
              <div className="flex gap-2">
                {(["all", "pending", "approved"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setPhotographerFilter(f)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                      photographerFilter === f ? "bg-blue-600 text-white" : "bg-white border border-gray-200 text-gray-600"
                    }`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                    {f === "pending" && (stats?.pendingApprovals ?? 0) > 0 && (
                      <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-1.5">{stats?.pendingApprovals}</span>
                    )}
                  </button>
                ))}
              </div>

              {photographersQuery.isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>
              ) : filteredPhotographers.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Camera className="w-10 h-10 mx-auto mb-2" />
                  <p>No photographers in this category</p>
                </div>
              ) : (
                filteredPhotographers.map((p: any) => {
                  const ph = p.photographer;
                  const isExpanded = expandedPhotographerId === ph.id;
                  const detail = isExpanded ? photographerDetailQuery.data : null;
                  const onboardingStep = ph.onboardingStep ?? 0;

                  return (
                    <div key={ph.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                      {/* Header row */}
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          {ph.profileImage ? (
                            <img src={ph.profileImage} alt={p.userName} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <Camera className="w-6 h-6 text-blue-500" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm font-bold text-gray-900">{p.userName}</p>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ph.isApproved ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"}`}>
                                {ph.isApproved ? "Approved" : "Pending"}
                              </span>
                              {ph.onboardingCompletedAt && (
                                <span className="text-xs px-2 py-0.5 rounded-full font-medium text-blue-600 bg-blue-50">Onboarding Complete</span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500">{p.userEmail}</p>
                            {ph.city && <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{ph.city}{ph.state ? `, ${ph.state}` : ""}</p>}

                            {/* Onboarding progress */}
                            <div className="mt-2">
                              <div className="flex gap-1">
                                {ONBOARDING_STEPS.map((step, i) => (
                                  <div key={step} className="flex-1">
                                    <div className={`h-1.5 rounded-full ${i < onboardingStep ? "bg-blue-500" : "bg-gray-200"}`} />
                                    <p className={`text-[10px] mt-0.5 text-center ${i < onboardingStep ? "text-blue-600" : "text-gray-400"}`}>{step}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex flex-col gap-1.5 items-end flex-shrink-0">
                            <div className="flex gap-1.5">
                              <Button
                                size="sm"
                                onClick={() => approvePhotographerMutation.mutate({ photographerId: ph.id, approve: !ph.isApproved })}
                                disabled={approvePhotographerMutation.isPending}
                                className={`rounded-xl h-7 px-2.5 text-xs ${ph.isApproved ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200" : "bg-green-600 hover:bg-green-700 text-white"}`}
                              >
                                {ph.isApproved ? <><XCircle className="w-3 h-3 mr-1" />Reject</> : <><CheckCircle2 className="w-3 h-3 mr-1" />Approve</>}
                              </Button>
                            </div>
                            <button
                              onClick={() => {
                                if (isExpanded) {
                                  setExpandedPhotographerId(null);
                                } else {
                                  setExpandedPhotographerId(ph.id);
                                }
                              }}
                              className="text-xs text-blue-600 flex items-center gap-0.5 hover:underline"
                            >
                              {isExpanded ? <><ChevronUp className="w-3 h-3" />Hide</> : <><ChevronDown className="w-3 h-3" />View Portfolio</>}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="border-t border-gray-100 p-4 bg-gray-50 space-y-4">
                          {photographerDetailQuery.isLoading ? (
                            <div className="flex justify-center py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-500" /></div>
                          ) : detail ? (
                            <>
                              {/* Bio */}
                              {detail.photographer.bio && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-600 mb-1">Bio</p>
                                  <p className="text-sm text-gray-700">{detail.photographer.bio}</p>
                                </div>
                              )}

                              {/* Services */}
                              {(detail.services ?? []).length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-600 mb-2">Services Offered</p>
                                  <div className="flex flex-wrap gap-2">
                                    {(detail.services ?? []).map((svc: any) => (
                                      <span key={svc.service.id} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg font-medium">
                                        {svc.service.name} · ${parseFloat(String(svc.customPrice ?? svc.service.basePrice)).toFixed(0)}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Availability */}
                              {(detail.availability ?? []).length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-600 mb-2">Availability</p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {(detail.availability ?? []).map((slot: any) => {
                                      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
                                      return (
                                        <span key={slot.id} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-lg">
                                          {days[slot.dayOfWeek]} {slot.startTime}–{slot.endTime}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* Portfolio */}
                              {(detail.portfolio ?? []).length > 0 ? (
                                <div>
                                  <p className="text-xs font-semibold text-gray-600 mb-2">Portfolio ({detail.portfolio.length} photos)</p>
                                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                                    {(detail.portfolio ?? []).map((img: any) => (
                                      <a key={img.id} href={img.imageUrl} target="_blank" rel="noopener noreferrer">
                                        <img
                                          src={img.imageUrl}
                                          alt={img.caption ?? "Portfolio"}
                                          className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition"
                                        />
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center py-4 text-gray-400">
                                  <ImageIcon className="w-8 h-8 mx-auto mb-1" />
                                  <p className="text-xs">No portfolio images uploaded yet</p>
                                </div>
                              )}

                              {/* Reviews */}
                              {(detail.reviews ?? []).length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-600 mb-2">Reviews ({detail.reviews.length})</p>
                                  <div className="space-y-2">
                                    {(detail.reviews ?? []).slice(0, 3).map((r: any) => (
                                      <div key={r.review.id} className="bg-white rounded-xl p-3 border border-gray-100">
                                        <div className="flex items-center gap-1 mb-1">
                                          {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`w-3 h-3 ${i < r.review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
                                          ))}
                                          <span className="text-xs text-gray-500 ml-1">{r.clientName}</span>
                                        </div>
                                        {r.review.comment && <p className="text-xs text-gray-600">{r.review.comment}</p>}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </>
                          ) : (
                            <p className="text-xs text-gray-400 text-center py-2">No additional details available</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ── USERS ────────────────────────────────────────────────────────── */}
          {activeTab === "users" && (
            <div className="space-y-3">
              {usersQuery.isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>
              ) : (usersQuery.data?.rows ?? []).length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Users className="w-10 h-10 mx-auto mb-2" />
                  <p>No users yet</p>
                </div>
              ) : (
                (usersQuery.data?.rows ?? []).map((u: any) => (
                  <div key={u.id} className="bg-white rounded-2xl border border-gray-100 p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-gray-900">{u.name ?? "Unnamed User"}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            u.role === "admin" ? "text-purple-600 bg-purple-50" :
                            u.role === "photographer" ? "text-blue-600 bg-blue-50" :
                            "text-gray-600 bg-gray-50"
                          }`}>{u.role}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.isActive !== false ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"}`}>
                            {u.isActive !== false ? "Active" : "Inactive"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{u.email}</p>
                        <p className="text-xs text-gray-400">Joined {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 items-end flex-shrink-0">
                        {/* Role selector */}
                        <select
                          value={u.role}
                          onChange={(e) => updateUserRoleMutation.mutate({ userId: u.id, role: e.target.value as any })}
                          disabled={updateUserRoleMutation.isPending}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-400 bg-white"
                        >
                          <option value="user">User</option>
                          <option value="photographer">Photographer</option>
                          <option value="admin">Admin</option>
                        </select>
                        {/* Activate/Deactivate */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deactivateUserMutation.mutate({ userId: u.id, active: u.isActive === false })}
                          disabled={deactivateUserMutation.isPending}
                          className="rounded-lg h-7 px-2 text-xs"
                        >
                          {u.isActive !== false ? <><Ban className="w-3 h-3 mr-1" />Deactivate</> : <><Check className="w-3 h-3 mr-1" />Activate</>}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ── BOOKINGS ─────────────────────────────────────────────────────── */}
          {activeTab === "bookings" && (
            <div className="space-y-3">
              {bookingsQuery.isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>
              ) : bookingRows.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <BookOpen className="w-10 h-10 mx-auto mb-2" />
                  <p>No bookings yet</p>
                </div>
              ) : (
                bookingRows.map((item: any) => {
                  const b = item.booking;
                  return (
                    <div key={b.id} className="bg-white rounded-2xl border border-gray-100 p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <p className="text-xs font-bold text-blue-600">{b.bookingCode}</p>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(b.status)}`}>{b.status}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${b.paymentStatus === "completed" ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"}`}>
                              {b.paymentStatus}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-800 truncate">{b.propertyAddress}</p>
                          <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                            <p className="text-xs text-gray-500">Client: {item.clientName ?? "—"}</p>
                            {item.photographerName && <p className="text-xs text-gray-500">Photographer: {item.photographerName}</p>}
                            <p className="text-xs text-gray-500">Total: <span className="font-semibold text-gray-800">${parseFloat(String(b.totalPrice ?? 0)).toFixed(2)}</span></p>
                          </div>
                          {b.scheduledDate && (
                            <p className="text-xs text-gray-400 mt-0.5">{new Date(b.scheduledDate).toLocaleString()}</p>
                          )}
                        </div>
                        <div className="flex flex-col gap-1.5 items-end flex-shrink-0">
                          <select
                            value={b.status}
                            onChange={(e) => updateBookingStatusMutation.mutate({ bookingId: b.id, status: e.target.value as any })}
                            disabled={updateBookingStatusMutation.isPending}
                            className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-400 bg-white"
                          >
                            {BOOKING_STATUSES.map(s => (
                              <option key={s} value={s}>{s.replace("_", " ")}</option>
                            ))}
                          </select>
                          {b.status !== "cancelled" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                if (confirm(`Cancel booking ${b.bookingCode}?`)) {
                                  deleteBookingMutation.mutate({ id: b.id });
                                }
                              }}
                              disabled={deleteBookingMutation.isPending}
                              className="rounded-lg h-7 px-2 text-xs text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3 mr-1" />Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ── PAYMENTS ─────────────────────────────────────────────────────── */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-4">
                  <p className="text-xs text-gray-500 mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">${parseFloat(String(stats?.totalRevenue ?? 0)).toFixed(2)}</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-4">
                  <p className="text-xs text-gray-500 mb-1">This Month</p>
                  <p className="text-2xl font-bold text-blue-600">${parseFloat(String(stats?.monthlyRevenue ?? 0)).toFixed(2)}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <h3 className="text-sm font-bold text-gray-900 mb-3">Transactions</h3>
                {transactionsQuery.isLoading ? (
                  <div className="flex justify-center py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-500" /></div>
                ) : (transactionsQuery.data ?? []).length === 0 ? (
                  <p className="text-center text-gray-400 py-4 text-sm">No transactions yet</p>
                ) : (
                  <div className="space-y-2">
                    {(transactionsQuery.data ?? []).map((t: any) => {
                      const txn = t.transaction;
                      return (
                        <div key={txn.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                          <div>
                            <p className="text-sm font-medium text-gray-800">{t.bookingCode ?? "—"}</p>
                            <p className="text-xs text-gray-400">{t.clientName ?? "Client"} · {txn.createdAt ? new Date(txn.createdAt).toLocaleDateString() : "—"}</p>
                            {txn.stripePaymentIntentId && (
                              <p className="text-xs text-gray-300 font-mono">{txn.stripePaymentIntentId.slice(0, 20)}…</p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-gray-900">${parseFloat(String(txn.amount ?? 0)).toFixed(2)}</p>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(txn.status ?? "")}`}>
                              {txn.status ?? "unknown"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── SERVICES & PRICING ───────────────────────────────────────────── */}
          {activeTab === "services" && (
            <div className="space-y-6">

              {/* ── Services ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Services</h3>
                    <p className="text-xs text-gray-400">These appear in the client booking flow and photographer onboarding</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setShowNewServiceForm(!showNewServiceForm)}
                    className="rounded-xl gap-1.5 text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Service
                  </Button>
                </div>

                {/* New service form */}
                {showNewServiceForm && (
                  <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-3">
                    <p className="text-xs font-semibold text-blue-800">New Service</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Name *</label>
                        <input
                          value={newService.name}
                          onChange={(e) => setNewService(p => ({ ...p, name: e.target.value }))}
                          placeholder="e.g. Real Estate Photography"
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Type *</label>
                        <select
                          value={newService.serviceType}
                          onChange={(e) => setNewService(p => ({ ...p, serviceType: e.target.value as "base" | "addon" }))}
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        >
                          <option value="base">Base Service</option>
                          <option value="addon">Add-on</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Base Price ($) *</label>
                        <input
                          type="number"
                          value={newService.basePrice}
                          onChange={(e) => setNewService(p => ({ ...p, basePrice: parseFloat(e.target.value) || 0 }))}
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Delivery Time</label>
                        <input
                          value={newService.deliveryTime}
                          onChange={(e) => setNewService(p => ({ ...p, deliveryTime: e.target.value }))}
                          placeholder="e.g. 24–48 hours"
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1 block">Description</label>
                      <input
                        value={newService.description}
                        onChange={(e) => setNewService(p => ({ ...p, description: e.target.value }))}
                        placeholder="Short description"
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => createServiceMutation.mutate(newService)}
                        disabled={createServiceMutation.isPending || !newService.name}
                        className="rounded-xl gap-1.5 text-xs"
                      >
                        {createServiceMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                        Create Service
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setShowNewServiceForm(false)} className="rounded-xl text-xs">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {servicesQuery.isLoading ? (
                  <div className="flex justify-center py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-500" /></div>
                ) : (servicesQuery.data ?? []).length === 0 ? (
                  <p className="text-center text-gray-400 py-4 text-sm">No services yet</p>
                ) : (
                  <div className="space-y-3">
                    {(servicesQuery.data ?? []).map((svc: any) => {
                      const isEditing = editingServiceId === svc.id;
                      return (
                        <div key={svc.id} className={`rounded-xl border p-3 transition ${isEditing ? "border-blue-300 bg-blue-50" : "border-gray-100"}`}>
                          {isEditing ? (
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Name</label>
                                  <input
                                    value={editServiceData.name}
                                    onChange={(e) => setEditServiceData(p => ({ ...p, name: e.target.value }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Type</label>
                                  <select
                                    value={editServiceData.serviceType}
                                    onChange={(e) => setEditServiceData(p => ({ ...p, serviceType: e.target.value as "base" | "addon" }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  >
                                    <option value="base">Base Service</option>
                                    <option value="addon">Add-on</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Base Price ($)</label>
                                  <input
                                    type="number"
                                    value={editServiceData.basePrice}
                                    onChange={(e) => setEditServiceData(p => ({ ...p, basePrice: parseFloat(e.target.value) || 0 }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Delivery Time</label>
                                  <input
                                    value={editServiceData.deliveryTime}
                                    onChange={(e) => setEditServiceData(p => ({ ...p, deliveryTime: e.target.value }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="text-xs text-gray-600 mb-1 block">Description</label>
                                <input
                                  value={editServiceData.description}
                                  onChange={(e) => setEditServiceData(p => ({ ...p, description: e.target.value }))}
                                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                />
                              </div>
                              <div className="flex items-center gap-2">
                                <label className="text-xs text-gray-600">Active</label>
                                <input
                                  type="checkbox"
                                  checked={editServiceData.isActive}
                                  onChange={(e) => setEditServiceData(p => ({ ...p, isActive: e.target.checked }))}
                                  className="rounded"
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => updateServiceMutation.mutate({ id: svc.id, ...editServiceData })}
                                  disabled={updateServiceMutation.isPending}
                                  className="rounded-xl gap-1.5 text-xs"
                                >
                                  {updateServiceMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                                  Save
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => setEditingServiceId(null)} className="rounded-xl text-xs">
                                  <X className="w-3 h-3 mr-1" />Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-semibold text-gray-800">{svc.name}</p>
                                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${svc.serviceType === "addon" ? "text-purple-600 bg-purple-50" : "text-blue-600 bg-blue-50"}`}>
                                    {svc.serviceType}
                                  </span>
                                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${svc.isActive ? "text-green-600 bg-green-50" : "text-gray-400 bg-gray-100"}`}>
                                    {svc.isActive ? "Active" : "Inactive"}
                                  </span>
                                </div>
                                {svc.description && <p className="text-xs text-gray-400 mt-0.5">{svc.description}</p>}
                                {svc.deliveryTime && <p className="text-xs text-gray-400">Delivery: {svc.deliveryTime}</p>}
                              </div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-gray-900">${parseFloat(String(svc.basePrice ?? 0)).toFixed(0)}</p>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setEditingServiceId(svc.id);
                                    setEditServiceData({
                                      name: svc.name,
                                      description: svc.description ?? "",
                                      basePrice: parseFloat(String(svc.basePrice ?? 0)),
                                      serviceType: svc.serviceType,
                                      deliveryTime: svc.deliveryTime ?? "",
                                      isActive: svc.isActive,
                                    });
                                  }}
                                  className="rounded-lg h-7 px-2 text-xs"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    if (confirm(`Deactivate "${svc.name}"?`)) {
                                      deleteServiceMutation.mutate({ id: svc.id });
                                    }
                                  }}
                                  disabled={deleteServiceMutation.isPending}
                                  className="rounded-lg h-7 px-2 text-xs text-red-600 border-red-200 hover:bg-red-50"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* ── Pricing Rules ── */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Property Size Pricing</h3>
                    <p className="text-xs text-gray-400">Base prices shown to clients in the booking flow — changes apply immediately</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setShowNewPricingForm(!showNewPricingForm)}
                    className="rounded-xl gap-1.5 text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Rule
                  </Button>
                </div>

                {/* New pricing rule form */}
                {showNewPricingForm && (
                  <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-3">
                    <p className="text-xs font-semibold text-blue-800">New Pricing Rule</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Label *</label>
                        <input
                          value={newPricing.label}
                          onChange={(e) => setNewPricing(p => ({ ...p, label: e.target.value }))}
                          placeholder="e.g. Up to 1,000 sqft"
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Price ($) *</label>
                        <input
                          type="number"
                          value={newPricing.price}
                          onChange={(e) => setNewPricing(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))}
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Min sqft *</label>
                        <input
                          type="number"
                          value={newPricing.minSqft}
                          onChange={(e) => setNewPricing(p => ({ ...p, minSqft: parseInt(e.target.value) || 0 }))}
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 mb-1 block">Max sqft (blank = unlimited)</label>
                        <input
                          type="number"
                          value={newPricing.maxSqft ?? ""}
                          onChange={(e) => setNewPricing(p => ({ ...p, maxSqft: e.target.value ? parseInt(e.target.value) : null }))}
                          placeholder="Leave blank for no limit"
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => createPricingMutation.mutate(newPricing)}
                        disabled={createPricingMutation.isPending || !newPricing.label || newPricing.price <= 0}
                        className="rounded-xl gap-1.5 text-xs"
                      >
                        {createPricingMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                        Create Rule
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setShowNewPricingForm(false)} className="rounded-xl text-xs">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {pricingQuery.isLoading ? (
                  <div className="flex justify-center py-4"><Loader2 className="w-5 h-5 animate-spin text-blue-500" /></div>
                ) : (pricingQuery.data ?? []).length === 0 ? (
                  <p className="text-center text-gray-400 py-4 text-sm">No pricing rules yet</p>
                ) : (
                  <div className="space-y-3">
                    {(pricingQuery.data ?? []).map((rule: any) => {
                      const isEditing = editingPricingId === rule.id;
                      return (
                        <div key={rule.id} className={`rounded-xl border p-3 transition ${isEditing ? "border-blue-300 bg-blue-50" : "border-gray-100"}`}>
                          {isEditing ? (
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Label</label>
                                  <input
                                    value={editPricingData.label}
                                    onChange={(e) => setEditPricingData(p => ({ ...p, label: e.target.value }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Price ($)</label>
                                  <input
                                    type="number"
                                    value={editPricingData.price}
                                    onChange={(e) => setEditPricingData(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Min sqft</label>
                                  <input
                                    type="number"
                                    value={editPricingData.minSqft}
                                    onChange={(e) => setEditPricingData(p => ({ ...p, minSqft: parseInt(e.target.value) || 0 }))}
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-gray-600 mb-1 block">Max sqft</label>
                                  <input
                                    type="number"
                                    value={editPricingData.maxSqft ?? ""}
                                    onChange={(e) => setEditPricingData(p => ({ ...p, maxSqft: e.target.value ? parseInt(e.target.value) : null }))}
                                    placeholder="Blank = unlimited"
                                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
                                  />
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => updatePricingMutation.mutate({ id: rule.id, ...editPricingData })}
                                  disabled={updatePricingMutation.isPending}
                                  className="rounded-xl gap-1.5 text-xs"
                                >
                                  {updatePricingMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                                  Save
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => setEditingPricingId(null)} className="rounded-xl text-xs">
                                  <X className="w-3 h-3 mr-1" />Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-semibold text-gray-800">{rule.label}</p>
                                <p className="text-xs text-gray-400">
                                  {rule.minSqft?.toLocaleString()} – {rule.maxSqft ? rule.maxSqft.toLocaleString() : "∞"} sqft
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-blue-600">${parseFloat(String(rule.price ?? 0)).toFixed(0)}</p>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setEditingPricingId(rule.id);
                                    setEditPricingData({
                                      price: parseFloat(String(rule.price ?? 0)),
                                      label: rule.label ?? "",
                                      minSqft: rule.minSqft ?? 0,
                                      maxSqft: rule.maxSqft ?? null,
                                    });
                                  }}
                                  className="rounded-lg h-7 px-2 text-xs"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    if (confirm(`Delete pricing rule "${rule.label}"?`)) {
                                      deletePricingMutation.mutate({ id: rule.id });
                                    }
                                  }}
                                  disabled={deletePricingMutation.isPending}
                                  className="rounded-lg h-7 px-2 text-xs text-red-600 border-red-200 hover:bg-red-50"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    </AdminLayout>
  );
}
